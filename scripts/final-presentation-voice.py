#!/usr/bin/env python3
"""decks/final-presentation のノートを、あかねボイス(aoikane)で読み上げ音声にし、合計をちょうど --total 秒にそろえる。

  aoikane serve --listen 127.0.0.1:18080   # 別の端末で(複数立てると並列で速い)
  python3 scripts/final-presentation-voice.py [--url http://127.0.0.1:18080 ...] [--total 900] [--rate 1.25]

- ノートを [click:N] ごとに区切り、public/voice/sNN_J.mp3(NN = ページ、J = 何個目のセリフ)に書く。
  合成した wav は文章と合成条件のハッシュで .cache/ に置き、同じ条件なら作り直さない。
- 各スライドの est を「セリフの長さ + 区切りごとの間(GAP 秒)」の切り上げにし、
  余った秒は、セリフの長いスライドから 1 秒ずつ配って、合計をちょうど --total 秒にする。
  デモの待ち時間はない。足りない・余りすぎるときは止まるので、台本を直す。
- 要るもの: aoikane(github.com/a-kaibu/aoikane)と ffmpeg。
"""
import argparse
import atexit
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import tempfile
import threading
import urllib.request
import wave
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DECK = os.path.join(ROOT, 'decks', 'final-presentation')
SLIDES = os.path.join(DECK, 'slides.md')
OUT = os.path.join(DECK, 'public', 'voice')
CACHE = os.path.join(ROOT, '.cache', 'final-presentation-voice')
VOICE = 'KotonohaAkane_ns_48'
# 区切りごとの間の予算(秒)。自動送りでは読み込み等の遅れをこの間から吸収する。
GAP = 0.6
# 1 スライドに足してよい余りの上限(秒)。これを超えるほど余るなら台本が短すぎる。
MAX_PAD = 3

ap = argparse.ArgumentParser()
ap.add_argument('--url', action='append', help='aoikane serve の URL(複数可)')
ap.add_argument('--total', type=int, default=900, help='合計の秒数(オートモードで通すと毎回この長さになる)')
ap.add_argument('--rate', type=float, default=1.25, help='読み上げ速度(既定: 1.25 倍)')
ap.add_argument('--measure', action='store_true', help='音声を作って長さを表示するだけで、slides.md は書き換えない')
args = ap.parse_args()
urls = args.url or ['http://127.0.0.1:18080']

text = open(SLIDES, encoding='utf-8').read()
parts = re.split(r'\n(?=---\ntitle: )', text)


def note_lines(part):
    notes = re.findall(r'<!--\n(.*?)\n-->', part, re.S)
    note = notes[-1] if notes else ''
    return [line.strip() for line in note.split('\n') if line.strip()]


def spoken(line):
    """読み上げる文。{表示|読み} と書いた所は「読み」で読む(字幕は liveSlide.ts の shownText が「表示」を出す)。"""
    return re.sub(r'\{([^{}|]+)\|([^{}]+)\}', r'\2', line)


def segments(part):
    """ノートのセリフ。composables/liveSlide.ts の parseComments と同じく、空でない 1 行が 1 セリフ。"""
    return [spoken(re.sub(r'^\[click(?::\d+|\+\d+)?\]\s*', '', line)) for line in note_lines(part)]


def segment_clicks(part):
    """セリフが出るクリック番号。liveSlide.ts の parseComments と同じ規則。"""
    clicks = []
    previous = -1
    for line in note_lines(part):
        marker = re.match(r'^\[click(?::(\d+)|\+(\d+))?\]\s*', line)
        click = (int(marker[1]) if marker and marker[1] is not None else
                 previous + int(marker[2]) if marker and marker[2] is not None else previous + 1)
        click = max(0, click)
        clicks.append(click)
        previous = click
    return clicks


os.makedirs(OUT, exist_ok=True)
os.makedirs(CACHE, exist_ok=True)
# mp3 はいったん作業用のフォルダに作る。--measure や尺の検証で止まったときは、発表用の音声を変えない。
# os.replace で入れ替えられるよう、作業用のフォルダは発表用のフォルダと同じ場所(デッキの中)に置く
STAGE = tempfile.mkdtemp(dir=DECK, prefix='.voice-stage-')
# 途中で例外や中断(パイプの切断など)があっても、作業用のフォルダは残さない
atexit.register(shutil.rmtree, STAGE, ignore_errors=True)
jobs = []
for i, part in enumerate(parts):
    for j, seg in enumerate(segments(part)):
        jobs.append((f's{i + 1:02d}_{j}', seg))

# localhost の aoikane にはプロキシを通さない
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
lock = threading.Lock()
counter = iter(range(10 ** 9))


def synth(job):
    """1 セリフを合成して(前回と同じ文章なら使い回し)mp3 にし、長さ(秒)を返す。"""
    name, seg = job
    # 声や速度が違う音声を再利用しないよう、合成条件もキャッシュキーに含める。
    cache_key = json.dumps({'text': seg, 'voice': VOICE, 'rate': args.rate}, ensure_ascii=False, sort_keys=True)
    wav = os.path.join(CACHE, hashlib.sha256(cache_key.encode()).hexdigest()[:16] + '.wav')
    if not os.path.exists(wav):
        with lock:
            url = urls[next(counter) % len(urls)]
        req = urllib.request.Request(
            url.rstrip('/') + '/v1/synthesize',
            data=json.dumps({'text': seg, 'voice': VOICE, 'rate': args.rate}).encode(),
            headers={'Content-Type': 'application/json'},
        )
        data = opener.open(req, timeout=1800).read()
        # 同じ文章を別のスレッドが同時に書いても壊れないよう、書き手ごとの一時ファイルから置き換える
        fd, tmp = tempfile.mkstemp(dir=CACHE, suffix='.wav')
        with os.fdopen(fd, 'wb') as f:
            f.write(data)
        os.replace(tmp, wav)
        print('synth', name, flush=True)
    mp3 = os.path.join(STAGE, name + '.mp3')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000',
                    '-codec:a', 'libmp3lame', '-b:a', '48k', mp3], check=True)
    # 再生される長さは mp3 のもの(エンコーダーの前後の無音を含む)で測る
    probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3],
                           check=True, capture_output=True, text=True)
    w = wave.open(wav)
    return name, max(float(probe.stdout), w.getnframes() / w.getframerate())


try:
    with ThreadPoolExecutor(max(2, len(urls) * 2)) as ex:
        durations = dict(ex.map(synth, jobs))
except BaseException:
    shutil.rmtree(STAGE, ignore_errors=True)
    raise


def give_up(message):
    shutil.rmtree(STAGE, ignore_errors=True)
    raise SystemExit(message)


needs = []
for i, part in enumerate(parts):
    segs = segments(part)
    needs.append(sum(durations[f's{i + 1:02d}_{j}'] for j in range(len(segs))) + GAP * len(segs))
ests = [math.ceil(n) for n in needs]
slack = args.total - sum(ests)
print(f'音声 {sum(durations.values()):.1f} 秒、間を含めて {sum(needs):.1f} 秒、切り上げ後 {sum(ests)} 秒、余り {slack} 秒')
if args.measure:
    for i, part in enumerate(parts):
        title = re.search(r'^title: (.*)$', part, re.M).group(1) if i else '表紙'
        print(f'{i + 1:2d} {needs[i]:6.1f} {title}')
    give_up(0)
if slack < 0:
    give_up(f'{-slack} 秒オーバー。台本を短くしてください')
if slack > MAX_PAD * len(parts):
    give_up(f'{slack} 秒余ります。台本を足してください')
# 余りは、セリフの長いスライドから順に 1 秒ずつ配る(沈黙が 1 か所に固まらないように)
order = sorted(range(len(parts)), key=lambda i: -needs[i])
k = 0
while slack:
    ests[order[k % len(order)]] += 1
    slack -= 1
    k += 1

out = []
for i, (part, est) in enumerate(zip(parts, ests)):
    new, n = re.subn(r'^est: .*$', f'est: {est // 60}:{est % 60:02d}', part, count=1, flags=re.M)
    if n != 1:
        give_up('est のないスライドがあります: ' + part.split('\n', 3)[1])
    clicks = segment_clicks(part)
    weights = [0.0] * (max(clicks, default=0) + 1)
    for j, click in enumerate(clicks):
        weights[click] += durations[f's{i + 1:02d}_{j}'] + GAP
    # 各段階は、音声 + 間の長さに比例して、ページの est を分け合う
    weight_total = sum(weights)
    ends = []
    elapsed = 0
    for weight in weights:
        elapsed += weight
        ends.append(round(elapsed / weight_total * est, 3) if weight_total else est)
    ends[-1] = est
    new = re.sub(r'^clickEst: .*\n?', '', new, flags=re.M)
    new = re.sub(r'^(est: .*)$', lambda m: m[0] + '\nclickEst: ' + json.dumps(ends), new, count=1, flags=re.M)
    out.append(new)
# 検証がすべて通った。書き出すもの(slides.md・計測 JSON)を先に一時ファイルとして書き切り、
# それから音声・slides.md・JSON を入れ替える。入れ替えの途中で失敗したら、元の一式に戻す。
DURATIONS = os.path.join(DECK, 'voice-durations.json')


def write_temp(prefix, suffix, text, like):
    fd, path = tempfile.mkstemp(dir=DECK, prefix=prefix, suffix=suffix)
    atexit.register(lambda: os.path.exists(path) and os.remove(path))
    with os.fdopen(fd, 'w', encoding='utf-8') as f:
        f.write(text)
    if os.path.exists(like):
        os.chmod(path, os.stat(like).st_mode)
    return path


slides_tmp = write_temp('.slides-', '.md', '\n'.join(out), SLIDES)
# テスト(tests/final-presentation-timing.test.ts)が、各段階の枠に音声が収まるかを確かめるのに使う
durations_tmp = write_temp('.voice-durations-', '.json', json.dumps(
    {'gap': GAP, 'total': args.total, 'durations': {k: round(v, 3) for k, v in sorted(durations.items())}},
    indent=1) + '\n', DURATIONS)

names = {name for name, _ in jobs}
# 今の一式(音声・slides.md・JSON)を、同じ場所の退避用フォルダへ移しておく
BACKUP = tempfile.mkdtemp(dir=DECK, prefix='.voice-old-')
atexit.register(shutil.rmtree, BACKUP, ignore_errors=True)
old = [f for f in os.listdir(OUT) if f.endswith('.mp3')]
placed = []
# 退避用のコピーを書き終えて、置き換えに入ったもの。ここに載ったものだけ戻せばよい
swapped = []
try:
    for f in old:
        os.replace(os.path.join(OUT, f), os.path.join(BACKUP, f))
    for name in names:
        # 置き換える前に記録する(途中で中断されても、戻す対象から漏れないように)
        placed.append(name + '.mp3')
        os.replace(os.path.join(STAGE, name + '.mp3'), os.path.join(OUT, name + '.mp3'))
    for kept, target, new in (('slides.md', SLIDES, slides_tmp), ('voice-durations.json', DURATIONS, durations_tmp)):
        if os.path.exists(target):
            shutil.copy2(target, os.path.join(BACKUP, kept))
        # 退避が書き終わってから、置き換える前に記録する
        swapped.append((kept, target))
        os.replace(new, target)
except BaseException:
    # 途中まで入れ替えたものを戻す(元の音声・slides.md・JSON)
    for f in placed:
        if os.path.exists(os.path.join(OUT, f)):
            os.remove(os.path.join(OUT, f))
    for f in old:
        if os.path.exists(os.path.join(BACKUP, f)):
            os.replace(os.path.join(BACKUP, f), os.path.join(OUT, f))
    for kept, target in swapped:
        if os.path.exists(os.path.join(BACKUP, kept)):
            os.replace(os.path.join(BACKUP, kept), target)
    raise
print(f'合計 {sum(ests)} 秒')

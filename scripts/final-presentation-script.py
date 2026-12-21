#!/usr/bin/env python3
"""decks/final-presentation/slides.md のセリフから原稿(script.md)を作る。

  python3 scripts/final-presentation-script.py

各スライドの見出しと、字幕に出るセリフ(1 行 = 1 つの字幕)を順に並べ、最後に references.md の参考文献を付ける。
{表示|読み} は字幕と同じく「表示」で書き出す。slides.md を直したら、これも作り直す。
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DECK = os.path.join(ROOT, 'decks', 'final-presentation')

text = open(os.path.join(DECK, 'slides.md'), encoding='utf-8').read()
parts = re.split(r'\n(?=---\ntitle: )', text)
durations = json.load(open(os.path.join(DECK, 'voice-durations.json'), encoding='utf-8'))

out = ['# enbu 最終発表の原稿', '',
       f'15分（{durations["total"]}秒）。茜の読み上げ（1.25倍）で、字幕にも同じ文が出る。', '']
elapsed = 0
for i, part in enumerate(parts, 1):
    title = re.search(r'^title: (.*)$', part, re.M)[1]
    est = re.search(r'^est: (\d+):(\d+)$', part, re.M)
    sec = int(est[1]) * 60 + int(est[2])
    out.append(f'## {i}. {title}（{elapsed // 60}:{elapsed % 60:02d}〜、{sec}秒）')
    out.append('')
    note = re.findall(r'<!--\n(.*?)\n-->', part, re.S)[-1]
    for line in note.split('\n'):
        line = re.sub(r'^\[click(?::\d+|\+\d+)?\]\s*', '', line.strip())
        if line:
            out.append(re.sub(r'\{([^{}|]+)\|([^{}]+)\}', r'\1', line))
    out.append('')
    elapsed += sec

out.append(open(os.path.join(DECK, 'references.md'), encoding='utf-8').read().rstrip('\n'))
open(os.path.join(DECK, 'script.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(f'script.md を書き出しました({len(parts)} 枚、{elapsed} 秒)')

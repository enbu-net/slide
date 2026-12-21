<script setup lang="ts">
// ほかのツールの画面のイメージ(説明用に描いたもので、実物の画面そのものではない)
withDefaults(defineProps<{ title: string, icon?: string, width?: string, head?: string }>(), { icon: '', width: '24rem', head: '#f3f4f6' })
</script>

<template>
  <div class="app-window" :style="{ width }">
    <div class="bar" :style="{ background: head }"><i /><i /><i /><span>{{ icon }} {{ title }}</span></div>
    <div class="body"><slot /></div>
  </div>
</template>

<style scoped>
.app-window {
  border: 2px solid #d1d5db;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  color: #111827;
  text-align: left;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}
.bar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.8rem;
  border-bottom: 1px solid #e5e7eb;
  font-size: 0.95rem;
  font-weight: bold;
}
.bar i { width: 0.6rem; height: 0.6rem; border-radius: 50%; background: #d1d5db; }
.bar span { margin-left: 0.4rem; }
.body { padding: 0.6rem 0.9rem; font-size: 1.05rem; line-height: 1.45; }
</style>

<script setup lang="ts">
// enbu デスクトップアプリの画面のモック(文言は enbu の web/messages/ja.json に合わせる)
withDefaults(defineProps<{ title?: string, width?: string }>(), { title: 'enbu', width: '30rem' })
</script>

<template>
  <div class="enbu-window" :style="{ width }">
    <div class="bar"><i /><i /><i /><span>💃 {{ title }}</span></div>
    <div class="body"><slot /></div>
  </div>
</template>

<style scoped>
.enbu-window {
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
  background: #f3f4f6;
  border-bottom: 1px solid #e5e7eb;
  font-size: 0.95rem;
  font-weight: bold;
  color: #374151;
}
.bar i { width: 0.65rem; height: 0.65rem; border-radius: 50%; background: #d1d5db; }
.bar span { margin-left: 0.5rem; }
.body { padding: 0.7rem 1rem 0.9rem; font-size: 1.05rem; line-height: 1.45; }
</style>

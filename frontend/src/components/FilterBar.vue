<script setup>
const model = defineModel()

const filters = [
  { key: 'all', label: 'Alles' },
  { key: 'text', label: '💬 Tekst' },
  { key: 'audio', label: '🎙️ Audio' },
  { key: 'pinned', label: '📌 Gepind' },
]

function btnClass(key) {
  return model.value === key
    ? 'bg-primary-600 text-text-inverted'
    : 'bg-surface-card text-text-secondary border border-border hover:bg-surface-hover'
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-3">
    <div class="flex items-center gap-2">
      <button
        v-for="f in filters"
        :key="f.key"
        @click="model = f.key"
        :class="btnClass(f.key)"
        class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
      >
        {{ f.label }}
      </button>
    </div>
  </div>
</template>

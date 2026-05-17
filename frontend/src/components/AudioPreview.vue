<template>
  <div class="p-3 bg-surface-muted rounded-xl border border-border">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="w-8 h-8 bg-accent-50 rounded-lg flex items-center justify-center">
          <svg class="w-4 h-4 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
          </svg>
        </span>
        <div>
          <p class="text-sm font-medium text-text-body">{{ fileName }}</p>
          <p class="text-xs text-text-muted">Klaar om te versturen</p>
        </div>
      </div>
      <button @click="$emit('clear')" class="text-text-muted hover:text-danger-500 transition-colors">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>
    <audio v-if="previewUrl" :src="previewUrl" controls class="w-full mt-2 h-8"></audio>
  </div>
</template>

<script setup>
defineProps({
  fileName: { type: String, required: true },
  previewUrl: { type: String, default: null },
})

defineEmits(['clear'])
</script>

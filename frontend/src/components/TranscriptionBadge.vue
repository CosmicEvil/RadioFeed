<template>
  <div v-if="status === 'pending'" class="flex items-center gap-2 p-3 bg-warning-50 rounded-lg border border-warning-100">
    <svg class="w-4 h-4 text-warning-500 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span class="text-sm text-warning-700">Transcriptie wordt verwerkt...</span>
  </div>

  <div v-else-if="status === 'completed'" class="p-3 bg-success-50 rounded-lg border border-success-100">
    <p class="text-sm text-text-body leading-relaxed">
      <span class="text-xs font-medium text-success-600 uppercase tracking-wide">Transcriptie</span><br />
      {{ text }}
    </p>
  </div>

  <div v-else-if="status === 'failed'" class="p-3 bg-danger-50 rounded-lg border border-danger-100">
    <span class="text-sm text-danger-600">Transcriptie mislukt</span>
  </div>
</template>

<script setup>
defineProps({
  status: { type: String, default: null },
  text: { type: String, default: null },
})
</script>

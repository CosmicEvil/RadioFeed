<template>
  <header class="bg-surface-card border-b border-border sticky top-0 z-50">
    <div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
          <svg class="w-5 h-5 text-text-inverted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </div>
        <div>
          <h1 class="text-lg font-semibold text-text-heading">DJ Dashboard</h1>
          <p class="text-xs text-text-muted">Live berichten feed</p>
        </div>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-success-500 rounded-full animate-pulse"></span>
          <span class="text-text-secondary">Live</span>
        </div>
        <span class="text-sm text-text-muted">{{ messageCount }} berichten</span>
        <router-link to="/" class="text-sm text-primary-600 hover:underline">← Submit</router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  messageCount: { type: Number, default: 0 },
})
</script>

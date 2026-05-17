<script setup>
import TranscriptionBadge from './TranscriptionBadge.vue'

const props = defineProps({
  message: { type: Object, required: true },
})

const emit = defineEmits(['toggle-pin'])

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div
    class="bg-surface-card rounded-xl border border-border-light p-4 shadow-sm hover:shadow-md transition-shadow"
    :class="{ 'ring-2 ring-primary-100 border-primary-200': message.pinned }"
  >
    <!-- Header -->
    <div class="flex items-center justify-between mb-2">
      <div class="flex items-center gap-2">
        <span
          class="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium"
          :class="message.type === 'audio' ? 'bg-accent-50 text-accent-700' : 'bg-primary-100 text-primary-700'"
        >
          {{ message.listenerName.charAt(0).toUpperCase() }}
        </span>
        <div>
          <span class="font-medium text-text-heading text-sm">{{ message.listenerName }}</span>
          <span v-if="message.location" class="ml-1 text-xs text-text-secondary">📍 {{ message.location }}</span>
          <span
            class="ml-2 text-xs px-2 py-0.5 rounded-full"
            :class="message.type === 'audio' ? 'bg-accent-50 text-accent-600' : 'bg-primary-50 text-primary-600'"
          >
            {{ message.type === 'audio' ? '🎙️ Audio' : '💬 Tekst' }}
          </span>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="emit('toggle-pin', message.id)"
          class="p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
          :class="message.pinned ? 'text-primary-600' : 'text-text-muted'"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.828 3.414l6.758 6.758-3.535 3.536L6.293 6.95l3.535-3.536zM4.879 13.364l2.121-2.121 3.536 3.535-2.122 2.122H4.88v-3.536z" />
          </svg>
        </button>
        <span class="text-xs text-text-muted">{{ formatTime(message.createdAt) }}</span>
      </div>
    </div>

    <!-- Text Content -->
    <div v-if="message.type === 'text'" class="pl-10">
      <p class="text-text-body text-sm leading-relaxed">{{ message.text }}</p>
    </div>

    <!-- Audio Content -->
    <div v-if="message.type === 'audio'" class="pl-10 space-y-2">
      <audio :src="message.audioUrl" controls class="w-full h-10 rounded-lg"></audio>
      <TranscriptionBadge
        :status="message.transcriptionStatus"
        :text="message.transcription"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWebSocket } from '../composables/useWebSocket'
import MessageCard from '../components/MessageCard.vue'
import DashboardHeader from '../components/DashboardHeader.vue'
import FilterBar from '../components/FilterBar.vue'

const { messages } = useWebSocket()
const filter = ref('all')

const filteredMessages = computed(() => {
  if (filter.value === 'text') return messages.value.filter((m) => m.type === 'text')
  if (filter.value === 'audio') return messages.value.filter((m) => m.type === 'audio')
  if (filter.value === 'pinned') return messages.value.filter((m) => m.pinned)
  return messages.value
})

async function togglePin(id) {
  await fetch(`/api/messages/${id}/pin`, { method: 'PATCH' })
}
</script>

<template>
  <div>
    <DashboardHeader :message-count="messages.length" />
    <FilterBar v-model="filter" />

    <main class="max-w-5xl mx-auto px-6 pb-8">
      <!-- Empty State -->
      <div v-if="filteredMessages.length === 0" class="text-center py-20">
        <div class="w-16 h-16 bg-surface-hover rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <p class="text-text-muted text-sm">Nog geen berichten ontvangen</p>
        <p class="text-text-muted text-xs mt-1">Berichten verschijnen hier in real-time</p>
      </div>

      <!-- Messages List -->
      <div class="space-y-3">
        <MessageCard
          v-for="msg in filteredMessages"
          :key="msg.id"
          :message="msg"
          @toggle-pin="togglePin"
        />
      </div>
    </main>
  </div>
</template>

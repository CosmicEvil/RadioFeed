import { ref, onMounted, onUnmounted } from 'vue'

export function useWebSocket() {
  const messages = ref([])
  let ws = null

  function connect() {
    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
    ws = new WebSocket(`${protocol}//${location.host}`)

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)

      if (data.type === 'initial_messages') {
        messages.value = data.messages
      } else if (data.type === 'new_message') {
        messages.value.unshift(data.message)
      } else if (data.type === 'transcription_update') {
        const msg = messages.value.find((m) => m.id === data.messageId)
        if (msg) {
          msg.transcription = data.transcription
          msg.transcriptionStatus = data.error ? 'failed' : 'completed'
        }
      } else if (data.type === 'pin_update') {
        const msg = messages.value.find((m) => m.id === data.messageId)
        if (msg) msg.pinned = data.pinned
      }
    }

    ws.onclose = () => {
      setTimeout(connect, 2000)
    }
  }

  onMounted(() => connect())
  onUnmounted(() => {
    if (ws) ws.close()
  })

  return { messages }
}

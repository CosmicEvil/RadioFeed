<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useAudioRecorder } from '../composables/useAudioRecorder'
import AudioPreview from '../components/AudioPreview.vue'
import SubmitHeader from '../components/SubmitHeader.vue'

const listenerName = ref('')
const location = ref('')
const textMessage = ref('')
const audioFile = ref(null)
const audioPreviewUrl = ref(null)
const audioFileName = ref('')
const sending = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

const { isRecording, recordingTime, recordedBlob, toggleRecording, clearRecording } =
  useAudioRecorder()

const canSend = computed(() => {
  return (
    listenerName.value.trim() &&
    (textMessage.value.trim() || audioFile.value || recordedBlob.value)
  )
})

// Watch for recorded blob to set preview
let blobWatcher = null
const checkBlob = setInterval(() => {
  if (recordedBlob.value && !audioPreviewUrl.value) {
    audioFile.value = null
    audioPreviewUrl.value = URL.createObjectURL(recordedBlob.value)
    audioFileName.value = `Opname (${recordingTime.value}s)`
  }
}, 200)
onUnmounted(() => clearInterval(checkBlob))

function handleFileUpload(event) {
  const file = event.target.files[0]
  if (file) {
    audioFile.value = file
    clearRecording()
    audioPreviewUrl.value = URL.createObjectURL(file)
    audioFileName.value = file.name
  }
}

function clearAudio() {
  audioFile.value = null
  audioPreviewUrl.value = null
  audioFileName.value = ''
  clearRecording()
}

async function handleRecord() {
  try {
    await toggleRecording()
  } catch {
    errorMsg.value = 'Microfoontoegang geweigerd. Sta microfoon toe in je browser.'
    setTimeout(() => (errorMsg.value = ''), 4000)
  }
}

async function sendMessage() {
  if (!canSend.value || sending.value) return

  sending.value = true
  errorMsg.value = ''
  successMsg.value = ''

  try {
    const formData = new FormData()
    formData.append('listenerName', listenerName.value.trim())
    if (location.value.trim()) formData.append('location', location.value.trim())

    if (audioFile.value || recordedBlob.value) {
      const blob = audioFile.value || recordedBlob.value
      const fileName = audioFile.value ? audioFile.value.name : 'recording.webm'
      formData.append('audio', blob, fileName)
    } else {
      formData.append('text', textMessage.value.trim())
    }

    const res = await fetch('/api/messages', { method: 'POST', body: formData })
    const data = await res.json()

    if (!res.ok) throw new Error(data.error || 'Versturen mislukt')

    successMsg.value = 'Bericht verstuurd!'
    textMessage.value = ''
    clearAudio()
    setTimeout(() => (successMsg.value = ''), 3000)
  } catch (err) {
    errorMsg.value = err.message
    setTimeout(() => (errorMsg.value = ''), 4000)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-lg">
      <div class="bg-surface-card rounded-2xl shadow-lg border border-border-light overflow-hidden">
        <SubmitHeader />

        <div class="p-6 space-y-5">
          <!-- Listener Name -->
          <div>
            <label class="block text-sm font-medium text-text-body mb-1.5">Je naam</label>
            <input
              v-model="listenerName"
              type="text"
              placeholder="Vul je naam in..."
              class="w-full px-4 py-2.5 border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            />
          </div>

          <!-- Location -->
          <div>
            <label class="block text-sm font-medium text-text-body mb-1.5">Locatie <span class="text-text-muted font-normal">(optioneel)</span></label>
            <input
              v-model="location"
              type="text"
              placeholder="Bijv. Amsterdam, in de auto..."
              class="w-full px-4 py-2.5 border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            />
          </div>

          <!-- Text Message -->
          <div>
            <label class="block text-sm font-medium text-text-body mb-1.5">Tekstbericht</label>
            <textarea
              v-model="textMessage"
              rows="3"
              placeholder="Typ je bericht..."
              class="w-full px-4 py-2.5 border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none"
            ></textarea>
          </div>

          <!-- Divider -->
          <div class="flex items-center gap-3">
            <div class="flex-1 h-px bg-border"></div>
            <span class="text-xs text-text-muted uppercase tracking-wide">of stuur audio</span>
            <div class="flex-1 h-px bg-border"></div>
          </div>

          <!-- Audio Buttons -->
          <div class="flex gap-3">
            <button
              @click="handleRecord"
              class="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium"
              :class="
                isRecording
                  ? 'border-danger-500 bg-danger-50 text-danger-700 animate-pulse'
                  : 'border-border hover:border-primary-200 hover:bg-primary-50 text-text-body'
              "
            >
              <svg class="w-5 h-5" :class="isRecording ? 'text-danger-500' : 'text-text-muted'" fill="currentColor" viewBox="0 0 20 20">
                <path v-if="!isRecording" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" />
                <path v-else d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1zm4 0a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1z" />
              </svg>
              {{ isRecording ? 'Stop opname' : 'Opnemen' }}
            </button>

            <label
              class="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-border hover:border-primary-200 hover:bg-primary-50 text-text-body text-sm font-medium cursor-pointer transition-all"
            >
              <svg class="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload bestand
              <input type="file" accept=".mp3,.wav,.m4a,.webm,.ogg" @change="handleFileUpload" class="hidden" />
            </label>
          </div>

          <!-- Audio Preview -->
          <AudioPreview
            v-if="audioFile || recordedBlob"
            :file-name="audioFileName"
            :preview-url="audioPreviewUrl"
            @clear="clearAudio"
          />

          <!-- Recording Timer -->
          <div v-if="isRecording" class="text-center">
            <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-danger-50 text-danger-700 rounded-full text-sm">
              <span class="w-2 h-2 bg-danger-500 rounded-full animate-pulse"></span>
              Opname: {{ recordingTime }}s
            </span>
          </div>

          <!-- Send Button -->
          <button
            @click="sendMessage"
            :disabled="!canSend || sending"
            class="w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2"
            :class="
              canSend && !sending
                ? 'bg-primary-600 text-text-inverted hover:bg-primary-700 shadow-lg shadow-primary-200'
                : 'bg-surface-hover text-text-muted cursor-not-allowed'
            "
          >
            <svg v-if="!sending" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <svg v-else class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
            {{ sending ? 'Versturen...' : 'Verstuur bericht' }}
          </button>

          <!-- Success -->
          <div v-if="successMsg" class="p-3 bg-success-50 border border-success-100 rounded-xl text-sm text-success-700 text-center">
            ✓ {{ successMsg }}
          </div>

          <!-- Error -->
          <div v-if="errorMsg" class="p-3 bg-danger-50 border border-danger-200 rounded-xl text-sm text-danger-700 text-center">
            {{ errorMsg }}
          </div>
        </div>
      </div>

      <p class="text-center mt-4 text-sm text-text-muted">
        <router-link to="/dashboard" class="text-primary-600 hover:underline">→ Open DJ Dashboard</router-link>
      </p>
    </div>
  </div>
</template>

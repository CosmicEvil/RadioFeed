import { ref } from 'vue'

export function useAudioRecorder() {
  const isRecording = ref(false)
  const recordingTime = ref(0)
  const recordedBlob = ref(null)

  let mediaRecorder = null
  let audioChunks = []
  let recordingInterval = null

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    mediaRecorder = new MediaRecorder(stream)
    audioChunks = []
    recordingTime.value = 0

    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data)
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: 'audio/webm' })
      recordedBlob.value = blob
      stream.getTracks().forEach((t) => t.stop())
    }

    mediaRecorder.start()
    isRecording.value = true
    recordingInterval = setInterval(() => recordingTime.value++, 1000)
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop()
    }
    isRecording.value = false
    clearInterval(recordingInterval)
  }

  function toggleRecording() {
    if (isRecording.value) {
      stopRecording()
    } else {
      return startRecording()
    }
  }

  function clearRecording() {
    recordedBlob.value = null
    recordingTime.value = 0
  }

  return { isRecording, recordingTime, recordedBlob, toggleRecording, clearRecording }
}

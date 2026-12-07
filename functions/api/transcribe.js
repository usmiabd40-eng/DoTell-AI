const MAX_AUDIO_BYTES = 20 * 1024 * 1024;
const MODEL = "@cf/openai/whisper-large-v3-turbo";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function onRequestPost({ request, env }) {
  if (!env.AI) {
    return json({ error: "The AI service is not connected yet. Add a Workers AI binding named AI to this Pages project, then redeploy." }, 503);
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Send audio as multipart form data." }, 400);
  }

  const audio = form.get("audio");
  if (!(audio instanceof File) || audio.size === 0) {
    return json({ error: "Choose a non-empty audio file." }, 400);
  }
  if (audio.size > MAX_AUDIO_BYTES) {
    return json({ error: "Audio file is too large. The current limit is 20 MB." }, 413);
  }
  const allowed = /^(audio\/(mpeg|mp3|wav|x-wav|mp4|m4a|ogg|webm|aac|flac)|application\/octet-stream)$/i;
  if (audio.type && !allowed.test(audio.type)) {
    return json({ error: "Unsupported audio format. Use MP3, WAV, M4A, OGG, AAC, FLAC, or WEBM." }, 415);
  }

  const language = String(form.get("language") || "").trim();
  const params = { audio: toBase64(await audio.arrayBuffer()), task: "transcribe", vad_filter: true };
  if (/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(language)) params.language = language;

  try {
    const result = await env.AI.run(MODEL, params);
    if (!result || typeof result.text !== "string") {
      return json({ error: "The transcription service returned an empty response. Try a shorter audio file." }, 502);
    }
    return json({
      text: result.text,
      vtt: result.vtt || "",
      words: result.words || [],
      segments: result.segments || [],
      word_count: result.word_count ?? result.words?.length ?? result.text.trim().split(/\s+/).filter(Boolean).length,
      transcription_info: result.transcription_info || null
    });
  } catch (error) {
    console.error("DoTell transcription failed", error?.message || "unknown error");
    return json({ error: "Whisper could not process this audio. Try a shorter or clearer audio file, then retry." }, 502);
  }
}

export async function onRequestGet() {
  return json({ service: "DoTell AI transcription", model: MODEL, status: "ready" });
}
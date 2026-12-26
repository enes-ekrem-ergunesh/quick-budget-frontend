import { HttpErrorHandler } from "@/utils/http-error-handler";
import { getToken } from "../auth/tokenStorage";
import { setAlert } from "../alert/components/Alert";

const API_URL: string = import.meta.env.VITE_API_URL;
const SUPPORTED_TYPES = [
  "flac",
  "mp3",
  "mp4",
  "mpeg",
  "mpga",
  "m4a",
  "ogg",
  "wav",
  "webm",
];

export async function apiPostQuickTextEntry(text_entry: string) {
  const access_token = getToken();
  const res = await fetch(`${API_URL}/quick-entry/text`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: access_token,
    },
    body: JSON.stringify({ text_entry: text_entry }),
  });
  if (res.status == 200) return res;
  else {
    HttpErrorHandler(res);
  }
}

export async function apiPostQuickAudioEntry(blob_url: string) {
  const access_token = getToken();
  const blob_response = await fetch(blob_url);
  const blob = await blob_response.blob();
  const mimeType = localStorage.getItem("audio_recorder_mime_type");
  console.log({
    type: blob.type,
    size: blob.size,
    bytes: blob.size,
  });
  if (!mimeType) {
    setAlert;
    setAlert("Audio Error", "Audio recorder couldn't be configured", "danger");
    return;
  }
  if (!SUPPORTED_TYPES.includes(mimeType.split("/")[1])) {
    setAlert(
      "Audio Error",
      "Audio from this device is not supported",
      "danger",
    );
    return;
  }
  const formData = new FormData();
  formData.append("audio_file", blob, `audio.${mimeType.split("/")[1]}`);
  const res = await fetch(`${API_URL}/quick-entry/audio`, {
    method: "POST",
    headers: {
      Authorization: access_token,
    },
    body: formData,
  });
  if (res.status == 200) return res;
  else {
    await HttpErrorHandler(res);
  }
}

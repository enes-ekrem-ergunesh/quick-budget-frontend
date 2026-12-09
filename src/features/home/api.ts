import { HttpErrorHandler } from "@/utils/http-error-handler";
import { getToken } from "../auth/tokenStorage";

const API_URL: string = import.meta.env.VITE_API_URL;

export async function apiPostQuickTextEntry(text_entry: string) {
  const access_token = getToken();
  const res = await fetch(`${API_URL}/quick-entry/text`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: access_token,
    },
    body: JSON.stringify({"text_entry": text_entry}),
  });
  if (res.status == 200) return res;
  else {
    HttpErrorHandler(res);
  }
}

export async function apiPostQuickAudioEntry(body: any) {
  const access_token = getToken();
  const res = await fetch(`${API_URL}/quick-entry/audio`, {
    method: "POST",
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: access_token,
    },
    body: JSON.stringify(body),
  });
  if (res.status == 200) return res;
  else {
    HttpErrorHandler(res);
  }
}
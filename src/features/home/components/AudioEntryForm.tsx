import {
  useReactMediaRecorder,
  type StatusMessages,
} from "react-media-recorder";
import { Mic, AudioLines, Save } from "lucide-react";
import type { EntryModel } from "@/features/entry/types";
import { apiPostQuickAudioEntry } from "../api";
import { setAlert } from "@/features/alert/components/Alert";
import { useEffect } from "react";
import { MissingAccessTokenError } from "@/lib/custom-errors";
import { useNavigate } from "react-router";

function RecordButton({ status }: { status: StatusMessages }) {
  if (status == "idle") {
    return <Mic className="text-blue-700 size-16" />;
  } else if (status == "recording") {
    return <AudioLines className="text-red-700 size-16" />;
  } else if (status == "stopped") {
    return <Save className="text-green-700 size-16" />;
  } else {
  }
}

export function AudioEntryForm() {
  let navigate = useNavigate();
  const { status, startRecording, stopRecording, mediaBlobUrl, clearBlobUrl } =
    useReactMediaRecorder({
      audio: true,
      video: false,
    });
  useEffect(() => {
    if (!localStorage.getItem("audio_recorder_mime_type")) getMimeType();
  }, []);
  async function getMimeType() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (event) => {
      localStorage.setItem(
        "audio_recorder_mime_type",
        event.data.type.split(";")[0],
      );
      console.log("Blob MIME:", event.data.type);
    };
    recorder.start();
    setTimeout(() => recorder.stop(), 3000);
  }
  async function handleSend() {
    if (!mediaBlobUrl) {
      setAlert("Audio Error", "Audio is not recorded properly", "danger");
      clearBlobUrl()
      return;
    }
    try {
      const entry: EntryModel = await (
        await apiPostQuickAudioEntry(mediaBlobUrl)
      )?.json();
      if(!entry){
        return
      }
      setAlert("New Entry", `Entry created: ${entry.title}`, "success");
      clearBlobUrl()
      console.log(entry);
    } catch (error) {
      if (error instanceof TypeError) {
        setAlert("New Entry", error.message, "danger");
      } else if (error instanceof MissingAccessTokenError) {
        navigate("/login");
        setAlert("Session", "Session was not found. Logged out", "info");
      }
    }
  }
  async function handleClick() {
    switch (status) {
      case "idle":
        startRecording();
        return;
      case "recording":
        stopRecording();
        return;
      case "stopped":
        await handleSend();
        return;
      default:
        return;
    }
  }

  return (
    <>
      <button onClick={() => handleClick()}>
        <RecordButton status={status} />
      </button>
    </>
  );
}

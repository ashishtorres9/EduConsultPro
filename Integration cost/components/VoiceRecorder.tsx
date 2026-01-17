import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';

interface VoiceRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
  isProcessing?: boolean;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordingComplete, isProcessing = false }) => {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' }); // webm is standard for MediaRecorder
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop()); // Stop mic
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      {isProcessing ? (
        <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
           <Loader2 className="w-5 h-5 animate-spin" />
           <span className="text-sm font-medium">Processing Audio...</span>
        </div>
      ) : isRecording ? (
        <button
          onClick={stopRecording}
          className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full hover:bg-red-200 transition-colors"
        >
          <Square className="w-5 h-5 fill-current" />
          <span className="text-sm font-medium animate-pulse">Recording... (Tap to stop)</span>
        </button>
      ) : (
        <button
          onClick={startRecording}
          type="button"
          className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors border border-gray-300"
        >
          <Mic className="w-5 h-5" />
          <span className="text-sm font-medium">Record Explanation</span>
        </button>
      )}
    </div>
  );
};

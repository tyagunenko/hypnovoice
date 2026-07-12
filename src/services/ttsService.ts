import type { SpeechSegment } from "@/domain/script";

export type VoiceInfo = {
  id: string;
  name: string;
  language: string;
};

export interface TtsService {
  getAvailableVoices(): Promise<VoiceInfo[]>;
  speakSegment(
    segment: SpeechSegment,
    options?: { onDone?: () => void; onError?: (error: Error) => void }
  ): Promise<void>;
  stop(): Promise<void>;
  isSpeaking(): Promise<boolean>;
}

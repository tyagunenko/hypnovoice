export type VoicePreset = {
  id: string;
  name: string;
  language: string;
  voiceId?: string;
  rate: number;
  pitch: number;
  volume: number;
};

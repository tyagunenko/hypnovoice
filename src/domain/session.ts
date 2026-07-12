export type AudioSession = {
  id: string;
  scriptId: string;
  title: string;
  voicePresetId: string;
  ambiencePresetId?: string;
  status: "draft" | "ready" | "failed";
  audioPath?: string;
  durationMs: number;
  createdAt: string;
  updatedAt: string;
};

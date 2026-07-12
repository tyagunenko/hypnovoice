export type SpeechSegment = {
  id: string;
  type: "speech";
  text: string;
  rate: number;
  pitch: number;
  volume: number;
};

export type PauseSegment = {
  id: string;
  type: "pause";
  durationMs: number;
};

export type ScriptSegment = SpeechSegment | PauseSegment;

export type HypnosisScript = {
  id: string;
  title: string;
  rawText: string;
  segments: ScriptSegment[];
  estimatedDurationMs: number;
  createdAt: string;
  updatedAt: string;
};

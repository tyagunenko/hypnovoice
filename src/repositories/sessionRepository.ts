import type { AudioSession } from "@/domain/session";

export interface SessionRepository {
  list(): Promise<AudioSession[]>;
}

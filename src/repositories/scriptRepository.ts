import type { HypnosisScript } from "@/domain/script";

export interface ScriptRepository {
  list(): Promise<HypnosisScript[]>;
}

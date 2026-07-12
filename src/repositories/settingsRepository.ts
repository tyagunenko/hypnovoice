export interface SettingsRepository {
  getBoolean(key: string): Promise<boolean | undefined>;
}

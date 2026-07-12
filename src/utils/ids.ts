export function createLocalId(prefix: string, now = Date.now()): string {
  return `${prefix}_${now.toString(36)}`;
}

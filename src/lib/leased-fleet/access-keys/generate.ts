export function generateSecondaryAccessKey() {
  const part = () => Math.random().toString(36).substring(2, 8).toUpperCase();
  return `LF-${part()}-${part()}-${part()}`;
}

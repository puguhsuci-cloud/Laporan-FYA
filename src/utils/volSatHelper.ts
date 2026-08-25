/**
 * Helper to split combined volume and unit strings like "24.50 m3" into separate volume & satuan
 */
export function splitVolSat(volSat?: string): { volume: string; satuan: string } {
  if (!volSat) return { volume: '', satuan: '' };
  const trimmed = volSat.trim();
  if (!trimmed) return { volume: '', satuan: '' };

  // Match leading number (including decimals, commas) and trailing string
  const match = trimmed.match(/^([\d.,]+)\s*(.*)$/);
  if (match) {
    return {
      volume: match[1] || '',
      satuan: match[2] || '',
    };
  }

  return { volume: trimmed, satuan: '' };
}

/**
 * Format volume and satuan back into a single string e.g. "24.50 m3"
 */
export function combineVolSat(volume?: string, satuan?: string, fallbackVolSat?: string): string {
  const vol = (volume ?? '').trim();
  const sat = (satuan ?? '').trim();

  if (vol && sat) {
    return `${vol} ${sat}`;
  }
  if (vol) return vol;
  if (sat) return sat;
  return fallbackVolSat || '';
}

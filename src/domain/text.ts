// Counts Unicode code points, matching PostgreSQL's char_length.
export function charLength(text: string): number {
  return [...text].length;
}

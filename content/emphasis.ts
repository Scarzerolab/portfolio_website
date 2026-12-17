export type Run = { text: string; bold: boolean };

export const parseEmphasis = (s: string): Run[] =>
  s
    .split(/\*\*(.+?)\*\*/)
    .map((text, i) => ({ text, bold: i % 2 === 1 }))
    .filter((r) => r.text !== "");

export const cleanText = (text = "") =>
  text
    .replace(/\r\n/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .replace(/[^\x20-\x7E\n]/g, " ")
    .trim();

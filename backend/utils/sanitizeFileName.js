export const sanitizeFileName = (name) => {
  const cleaned = name
    .normalize('NFKD')
    .replace(/[^\w.\-()\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return cleaned || `file-${Date.now()}`;
};

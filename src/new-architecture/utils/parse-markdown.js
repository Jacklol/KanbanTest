export const parseMarkdown = async md => {
  if (!md) return { __html: '' };
  const { marked } = await import('marked');
  const result = marked?.parse(md);
  return { __html: result };
};

import { marked } from 'marked';

export const parseMarkdown = md => {
  if (!md) return { __html: '' };
  const result = marked.parse(md ?? '');
  return { __html: typeof result === 'string' ? result : String(result) };
};

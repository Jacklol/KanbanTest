import { marked } from 'marked';

export const parseMarkdown = md => {
  const result = md ? marked?.parse(md) : '';
  return { __html: result };
};

import sanitizeHtml from 'sanitize-html';

export function sanitizeJsonBody(data) {
  const sanitizedBody = {};

  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      sanitizedBody[key] = sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} });
    } else {
      sanitizedBody[key] = value;
    }
  }

  return sanitizedBody;
}

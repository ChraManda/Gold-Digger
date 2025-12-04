export async function parseJson(req) {
  let body = ''

  for await (let chunk of req) {
    body += chunk
  }

  return JSON.parse(body)
}
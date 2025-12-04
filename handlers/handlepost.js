
import { sanitizeJsonBody } from '../utils/sanitizeBody.js'
import { sendResponses } from '../utils/sendResponses.js'
import {parseJson} from '../utils/parseJsonBody.js'
export async function handlepost(req, res) {
  try {
    const parsedBody = await parseJson(req)
    const sanitizedData =  sanitizeJsonBody(parsedBody)

     sendResponses(res, 200, 'application/json', JSON.stringify(sanitizedData))

    console.log(JSON.stringify(sanitizedData));

  } catch (err) {
    console.log(err);
  }
}

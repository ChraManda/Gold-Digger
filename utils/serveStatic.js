import path from 'node:path'
import fs from 'node:fs/promises'
import {getContentType} from './getContentType.js'
import {sendResponses} from './sendResponses.js'

export const serveStatic = async (req, res, baseDir) => {
    const publicDir = path.join(baseDir, 'public')
    const relativePath = path.join(publicDir,
      req.url === ('/') ? 'index.html': req.url
    )
    
  try {
    const content = await fs.readFile(relativePath)
    const extention = path.extname(relativePath)
    const extName = getContentType(extention)
    
    //Set the  Headers
    sendResponses(res, 200, extName, content)
  } catch (err) {
    if (err.code === 'ENOENT') {
      const errorPage = path.join(publicDir, '404.html')
      const errorContent = await fs.readFile(errorPage)
      sendResponses(res, 404, 'text/html', errorContent )
    } else {
      sendResponses(res, 500, 'text/html', `<html><h1>Server Error: ${err.code}</h1></html>`)
    }
  }
}
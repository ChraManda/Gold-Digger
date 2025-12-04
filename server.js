import http from 'node:http';
import { serveStatic } from './utils/serveStatic.js'
import { getDateTime, updateGoldPrice } from './utils/getTimeGold.js'
import { handlepost } from './handlers/handlepost.js'

const PORT = 8000
const __dirname = import.meta.dirname

let currentTime = getDateTime()
let currentPrice = updateGoldPrice()

// Update timestamp every second
setInterval(() => {
  currentTime = getDateTime()
}, 1000);

// Update gold price every second
setInterval(() => {
  currentPrice = updateGoldPrice()
}, 1000);

const server = http.createServer(async (req, res) => {
try {
  if (req.url.startsWith('/api')) {

    // BUY
    if (req.url === '/api/buy' && req.method === 'POST') {
       await handlepost(req, res)
       return
    }

    // STATUS
    if (req.url === '/api/status' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({
        status: 'online',
        timestamp: currentTime,
        price: currentPrice
      }))
      return
    }
  }

  // Static files
  return serveStatic(req, res, __dirname)
  
} catch (err) {
  console.log(err)
}
})

server.listen(PORT, () => {
  console.log('Server running on port', PORT)
})

const connectionStatus = document.getElementById('connection-status')
const dialog = document.querySelector('dialog')
const investmentSummary = document.getElementById('investment-summary')
const closeDialogBtn = document.getElementById('close-dialog-btn')
const investBtn = document.getElementById('invest-btn')

investBtn.addEventListener('click', handlePurchase)

closeDialogBtn.addEventListener('click', () => {
  dialog.close()
})
async function  handlePurchase (e) {
  e.preventDefault()
  const investmentAmount = document.getElementById('investment-amount')
  const money = Number(investmentAmount.value)
  
  const resStatus = await fetch('/api/status')
  const dataStatus = await resStatus.json()
  
  const goldPrice = money / dataStatus.price

  const post = {
    time: dataStatus.timestamp,
    amountPaid: investmentAmount.value,
    pricePerOz: dataStatus.price,
    goldSold: goldPrice
  }
  investmentSummary.textContent = `You just bought ${post.goldSold.toFixed(3)} ounces (ozt) for ₹${post.amountPaid}. \n You will receive documentation shortly.`
  dialog.showModal()
  
  await fetch('/api/buy',
  {
    method: 'POST',
    headers: {
       'Content-Type': 'application/json'
       },
    body: JSON.stringify(post)
  } )
}


async function checkStatus() {
  try {
    const data = await fetch('/api/status')
    const response = await data.json()

    const serverTime = new Date(response.timestamp)
    const now = new Date()
    
    const diff = now - serverTime  // ms
    
    let priceDisplay = document.getElementById('price-display')

    if (diff < 3000) {
      connectionStatus.textContent = 'Live Price 🟢'
      priceDisplay.textContent = `${response.price}`
    } else {
      connectionStatus.textContent = 'Server Lagging 🟡'
      priceDisplay.textContent = '----.--'
    }

  } catch (err) {
    
    connectionStatus.textContent = 'Disconnected 🔴'

    const priceDisplay = document.getElementById('price-display')
    priceDisplay.textContent = '----.--'
  }
}

setInterval(checkStatus, 2000)
checkStatus()

function getDateTime() {
  const now = new Date()

  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

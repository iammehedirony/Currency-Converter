const amountInput = document.querySelector('#amount')
const fromSelect = document.querySelector('#from')
const toSelect = document.querySelector('#to')
const resultInput = document.querySelector('#result')



window.addEventListener('load', fetchCurrencys)

amountInput.addEventListener('input', convertedCurrency)


// fetchCurrencys
async function fetchCurrencys ()  {
  const reponse = await fetch("https://api.exchangerate-api.com/v4/latest/BDT")
  const data = await reponse.json()
  console.log(data)

  const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD")
  const usdData = await res.json()

  const key = Object.keys(data.rates)
  const usdKey = Object.keys(usdData.rates)
  
  key.forEach(currency => {
    const fromOptions = document.createElement('option')
    fromOptions.value = currency
    fromOptions.innerText = currency
    fromSelect.appendChild(fromOptions)
  })
  
  usdKey.forEach(currency => {
    const toOptions = document.createElement('option')
    toOptions.value = currency
    toOptions.innerText = currency
    toSelect.appendChild(toOptions)
  })
}


// covertCurrency
async function convertedCurrency() {
 

  const amount = parseFloat(amountInput.value)
const from = fromSelect.value
  const to = toSelect.value
  
  if (amount <= 0) {
   return alert('please Inter a valid Value')
  }

  if (from === to) {
    return alert('from & to both are same')
  }

  const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
  const data = await res.json()

  const toRate = data.rates[to]

  const covertedAmount = (amount * toRate).toFixed(2)
  resultInput.value = covertedAmount
}


const form = document.getElementById("converter-form")
const amount = document.getElementById("amount")
const fromCurrency = document.getElementById("formCurrency")
const convertedAmount = document.getElementById("convertedAmount")
const toCurrency = document.getElementById("toCurrency")
const loading = document.querySelector(".loading")
const result = document.querySelector(".result")
const error = document.querySelector(".error")

const API_URL = "https://api.exchangerate-api.com/v4/latest/"

async function convertMoney() {
    loading.style.display = "block"
    result.textContent = ""
    error.textContent = ""

    try {
        const response = await fetch(API_URL + fromCurrency.value)
        const data = await response.json()

        const rate = data.rates[toCurrency.value]
        if (!rate) throw new Error("Taxa não encontrada")

        const convertedValue = (amount.value * rate).toFixed(2)
        result.style.display = "block"
        convertedAmount.value = convertedValue

        result.innerHTML = `
            <div style="font-size: 1.5rem; font-weight: bold;">
                ${amount.value} ${fromCurrency.value} = ${convertedAmount.value} ${toCurrency.value}
            </div>
            <div style="font-size: 0.8rem; margin-top: 7px">
                Taxa de câmbio: 1 ${fromCurrency.value} = ${rate} ${toCurrency.value}
            </div>
        `
    } catch (err) {
        error.style.display = "block"
        error.textContent = "Erro ao converter moeda."
    } finally {
        loading.style.display = "none"
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault()
    convertMoney()
})
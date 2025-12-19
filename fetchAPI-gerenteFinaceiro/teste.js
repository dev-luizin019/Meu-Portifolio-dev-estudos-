const data = new Date()
const formatada = Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short"
})
console.log(formatada.format(data))

const number = 199
const formataNumber = Intl.NumberFormat("pt-BR", {
    dateStyle: "long",
    currency: 'BRL',
    style: "currency"
})

const saldo = formataNumber.format(number)
console.log(saldo)

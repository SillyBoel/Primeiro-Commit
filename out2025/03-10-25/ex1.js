// let listadecompras = ['leite','ovo','farinha']

// const notas = [7,8,9]

// notas.forEach(num => {
//     console.log(num * 2)
// })

// const pets = ['cachorro','gato']
// console.log(pets)
// pets.push('piriquito')
// console.log(pets)
// pets.pop()
// console.log(pets)
// pets.unshift('piriquito')
// console.log(pets)
// pets.shift('piriquito')
// console.log(pets)
// const indice = pets.indexOf("gato")
// console.log(indice)
// const indiceinex = pets.indexOf("piriquito")
// console.log(indiceinex)
// const tempiriquito = pets.includes('piriquito')
// console.log(tempiriquito)
// pets.push('piriquito')
// console.log(pets)
// pets.splice(1, 1)
// console.log(pets)
// pets.splice(1, 0, 'rato', 'sapo')
// console.log(pets)

// const users = [{id: 1, nome: "iane"}, {id: 2, nome: "ana banana"}]
// const user = users.find(usuario => usuario.nome === "ana banana")
// console.log(user)

const num = [10, 5, 20, 15]
const maiorqdez = num.filter(n => n>10)
console.log(maiorqdez)
const impostoérobo = num.map(preco => preco * 1.1)
console.log(impostoérobo)
const soma = num.reduce((acumulador, numeroatual) => acumulador + numeroatual, 0)
console.log(soma)
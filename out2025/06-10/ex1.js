// const dados = {
//     "nome": "gabriel",
//     "cell": "21984046649",
//     "endereco": [
//         {
//             rua: "r. paverama",
//             numero: "00",
//             complemento: "lt 8 qd 47",
//             bairro: "cosmos",
//             cidade: "rio de janeiro",
//             estado: "rio de janeiro",
//             uf: "rj",
//             pais: "brasil"
//         }
//     ]
// }
// console.log(dados)
// console.log(dados.nome)
// console.log(dados.cell)
// console.log(dados.endereco)
// console.log(dados.endereco[0].uf)
// dados.endereco.lolo = "selvagem"

// let catalogocarros = [
//     {cor: "vermelho", modelo: "ferrari", ano: 2020},
//     {cor: "azul", modelo: "porche", ano: 2010}
// ]
// console.log(catalogocarros[1])

// console.log("###ex1###")
// let user = {
//     nome: 'arthur',
//     idade: '19', 
//     email: 'aeiou@gmail.com', 
//     estaLogado: false
// }
// console.log(user.nome,user.email)
// user.estaLogado = true
// user.cidade = 'rio de janeiro'
// console.log(user)

// console.log("###ex2###")
// const listatarefas = [
//     {tarefa: "varrer", id: 1, desc: "varrer a casa", conc: false},
//     {tarefa: "passar", id: 2, desc: "passar a roupa", conc: false},
//     {tarefa: "lavar", id: 3, desc: "lavar a louça", conc: false}
// ]
// console.log(listatarefas[1].desc)
// listatarefas[0].conc = true
// console.log(listatarefas)

// console.log("###ex3###")
// const biblioteca = [
//     {titulo: "a volta dos que não foram", autor: "apolo", lido: true},
//     {titulo: "a sublime arte de ligar o fds", autor: "gilberto gil", lido: false},
//     {titulo: "patchnotes do lol", autor: "anemona", lido: false},
//     {titulo: "fanfic de lobisomem sexy", autor: "isabelle", lido: true},
// ]
// for (let i = 0; i < 4; i++) {
//     if (biblioteca[i].lido === true) {
//         console.log("vc já leu o livro",biblioteca[i].titulo,"do autor",biblioteca[i].autor)
//     } else {
//         console.log("vc não leu o livro",biblioteca[i].titulo,"do autor",biblioteca[i].autor)
//     }   
// }

// console.log("###ex4###")
// let valortotal = 0
// const estoque = [
//     {nome: "arroz", preco: 9.99, quant: 12},
//     {nome: "cheetos", preco: 15.5, quant: 20},
//     {nome: "açai de garrafa", preco: 13, quant: 4},
//     {nome: "ice", preco: 6, quant: 27},
//     {nome: "pirulito", preco: 1.99, quant: 1}
// ]
// for (let j = 0; j < 5; j++) {
//     valortotal = valortotal + (estoque[j].preco * estoque[j].quant)
//     if (estoque[j].quant<=5) {
//         console.log(estoque[j].nome,"tem apens",estoque[j].quant,"unidades")
//     }
// } console.log("o valor total do estoque é", valortotal)


// console.log("###ex5###")
// const turma = {
//     "nomeDaTurma": "turma de dev de rede",
//     "alunos": [
//         {
//             nome: "isabelle",
//             notas: [7, 1, 4]
//         }, {
//             nome: "lillia",
//             notas: [5, 8, 8]
//         }, {
//             nome: "mr. bean",
//             notas: [10, 10, 10]
//         }
//     ]
// }
// for (let k = 0; k < 3; k++) {
//     let media = 0
//     for (let l = 0; l < 3; l++) {
//         media = media + turma.alunos[k].notas[l]   
//     }
//     media = media/3
//     console.log("media de",turma.alunos[k].nome,"é",media) 
// }


let valortotal = 0
const carrinhocompras = [
    {nome: "arroz", preco: 9.99, quant: 4, desc: 0.3},
    {nome: "feijão", preco: 12.99, quant: 2, desc: 0.5},
    {nome: "pipoca", preco: 3.99, quant: 7, desc: 0.2},
]
for (let i = 0; i < carrinhocompras.length; i++) {
    const produto = carrinhocompras[i];
    let subtotal = produto.preco * produto.quant
    let totaldesc = subtotal * produto.desc
    valortotal = valortotal + totaldesc
}
console.log("o valor total do carrinho é:",valortotal,"reais")


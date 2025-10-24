// const aluno = {
//     nome: 'ana',
//     nota: 8.5,
//     sexo: 'f',

//     falarnota: function() {
//        if (this.sexo === 'f') {
//         console.log('a aluna',this.nome,'tirou',this.nota)
//        } else {
//         console.log('o aluno',this.nome,'tirou',this.nota)
//        }
//     } 
// }
// aluno.falarnota()



const produto = {
    nome: 'pizzas do faustão',
    pag: 5500,
    autor: 'faustão',
    mostrarDetalhes: function () {
        console.log("O livro",this.nome,"escrito por",this.autor,
"tem",this.pag,"páginas.");
    },
}

const produto2 = {
    nome: 'xingxong',
    pag: 200,
    autor: 'hu tao',
    mostrarDetalhes: function () {
        console.log("O livro",this.nome,"escrito por",this.autor,
"tem",this.pag,"páginas.");
    },
}

produto2.mostrarDetalhes();
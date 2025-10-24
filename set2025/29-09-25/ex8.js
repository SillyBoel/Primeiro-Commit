let nun1 = 3
let nun2 = 2
let operador = ""
let result = null

if(operador==="+"){
    result = nun1 + nun2
} else if(operador==="-"){
    result = nun1 - nun2
} else if(operador==="*"){
    result = nun1 * nun2
} else if(operador==="/"){
    result = nun1 / nun2
} else {
    console.log("operador invalido")
}

console.log("a resposta da operação de",operador,"é:",result)
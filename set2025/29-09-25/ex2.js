let nota1 = 4
let nota2 = 4
let media = (nota1 + nota2)
let result = null

if (media/2 >= 7) {
    result = "aprovado!"
} else if (media/2 >=5 && media/2 <= 6.9) {
        result = "recuperação!"
    } else {
        result = "reprovado!" 
}
console.log(result)
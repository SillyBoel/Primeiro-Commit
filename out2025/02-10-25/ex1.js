let num1
let num2

// function somar(num1, num2) {
//     return num1 + num2
// }
// let resultado=somar(10,5)
// console.log(resultado)

// let oiiii = function(nome) {
//     console.log("olá,",nome,"!")
// }
// oiiii("jão")

// let dobrar = (a,b) => {
//     if(a >0){
//         return a * b
//     } return b
// }
// console.log(dobrar(9, 5))

// function name(a) {
//     if(a%2===0){
//         return ("true")
//     } return ("false")
// }
// console.log(name(2))

// let maior = (a,b) => {
//     if (a>b){
//         return a
//     } return b
// } 
// console.log(maior(5,6))

// function eprim(a) {
//     if (a<=1) {
//         return "false"
//     } for (let i = 2; i < a; i++) {
//         if (a%i === 0 ){
//             return "false"
            
//         } return "true"
         
//     } console.log(eprim(a))
// } 
// let teste = function(a) {
//     for (let i = 0; i <= a; i++) {
//       a = 100        
//     }
// }
// teste(100)

// let a = 101

// function epri(b) {
//     if (b<=1) {
//          return "false"
//     } else if (b===2) {
//             return "true"
//     } for (let i = 2; i < b; i++) {
//         if (b%i === 0 ){
//              return "false"           
//          } return "true"
//         }
// }

// for (let i = 1; i < a; i++) {
//     console.log(epri(i),i)
    
// }

function epri(a) {
    if (a <= 1) {
        return "não é primo"
    }
    for (let i = 2; i < a; i++) {
        if (a % i === 0) {
            return "não é primo"
        }
    }
    return "é primo"
}

for (let j = 1; j <= 100; j++) {
    console.log(j,epri(j))
    
}

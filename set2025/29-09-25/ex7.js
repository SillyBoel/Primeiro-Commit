let a = 2
let b = 3
let c = 4



if(a+b > c && a+c > b && c+b > a){
    if (a === b && a === c){
        console.log("esse triangulo é equilátero")
    } else if(a === b || a === c  || c === b){
        console.log("esse triangulo é isoceles")
    } else {
        console.log("esse triangulo é escaleno")
    }
} else {
    console.log("triangulo invalido")
}
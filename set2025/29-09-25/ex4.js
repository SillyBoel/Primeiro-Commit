let valcomp = 100
let cupdesc = "DESCONTO10"

if (valcomp >= 100  && cupdesc === "DESCONTO10"){
    valcomp = valcomp * 0.9
    console.log("10% de desconto aplicado! R$",valcomp)
    } else {
    console.log("10% de desconto nn aplicado! R$",valcomp) 
}
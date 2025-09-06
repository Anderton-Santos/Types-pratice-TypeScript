//npm run build:file -- src/type_assertions.ts

let pedido: unknown = "java"

//Afirmando que o estado é de fato uma String
let item: unknown = pedido as string

console.log(typeof item)
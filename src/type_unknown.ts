// npm run build:file -- src/type_unknown.ts

let pedido: unknown = "java"

//Tipo unknown só pode ser atribuido a tipo any ou unknown
// let item:number = pedido
let item: unknown = pedido

console.log(item)
// npm run build:file -- src/functions/funcoes.ts

// type ObejectProps = {
//   item: string;
//   item2: string
// }


function Persson(item: string, item2: string): void {

  // const product: ObejectProps = {
  //   item,
  //   item2
  // }

  // console.log(product)
  // console.log(product.item2)


  let acm: string[] = []
  acm.push(item)
  acm.push(item2)

  // acm.map((item) => console.log(item))
  // console.log(item)

  for (let i of acm) {
    console.log(i)

  }

}

Persson("Feição", "Arroz")
// npm run build:file -- src/functions/funcoes.ts
// type ObejectProps = {
//   item: string;
//   item2: string
// }
function Persson(item, item2) {
    // const product: ObejectProps = {
    //   item,
    //   item2
    // }
    // console.log(product)
    // console.log(product.item2)
    var acm = [];
    acm.push(item);
    acm.push(item2);
    // acm.map((item) => console.log(item))
    // console.log(item)
    for (var _i = 0, acm_1 = acm; _i < acm_1.length; _i++) {
        var i = acm_1[_i];
        console.log(i);
    }
}
Persson("Feição", "Arroz");

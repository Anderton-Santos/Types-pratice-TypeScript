// npm run build:file -- src/functions/valor_default.ts
function Cadastro(email, senha, nome, idade) {
    if (idade === void 0) { idade = "20"; }
    var data = { email: email, senha: senha, nome: nome, idade: idade };
    console.log(data);
}
Cadastro("teste@tes.com", "123123");

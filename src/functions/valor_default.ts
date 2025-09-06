// npm run build:file -- src/functions/valor_default.ts

function Cadastro(email: string, senha: string, nome?: string, idade = "20"): void {
  let data = { email, senha, nome, idade }

  console.log(data)

}

Cadastro("teste@tes.com", "123123")
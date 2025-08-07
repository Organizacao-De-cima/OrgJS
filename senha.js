let senhaCorreta = "Senai123"; // Define a senha correta para acesso
let tentativasSenha = 0; // Contador de tentativas de senha

// Loop para solicitação de senha com limite de tentativas
while (tentativasSenha < 3) {
  let senhaDigitada = prompt("Digite a senha para acessar o sistema: ");

  if (senhaDigitada === senhaCorreta) {
    console.log("Senha correta! Acesso concedido.");
    break; // Sai do loop de senha se a senha estiver correta
  } else {
    tentativasSenha++; // Incrementa o contador de tentativas
    // Informa ao usuário quantas tentativas restam
    console.log(
      "Senha incorreta. Tentativas restantes: " + (3 - tentativasSenha)
    );
  }
}

if (tentativasSenha === 3) {
  console.log("Acesso não autorizado. Você excedeu o número de tentativas.");
  process.exit();
}

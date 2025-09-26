import readline from 'readline';

export function fazerPergunta(pergunta) {
  const rl = readline.createInterface({ // le a pergunta no terminal
    input: process.stdin, 
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(pergunta, (resposta) => {
      rl.close();
      resolve(resposta);
    });
  });
}

unction sortearNome(nomes) {

  if (nomes.length === 0) {
    return "Nenhum nome fornecido para o sorteio.";
  }


  const indiceAleatorio = Math.floor(Math.random() * nomes.length);


  return nomes[indiceAleatorio];
}


const participantes = ["Ana", "Bruno", "Carla", "Daniel", "Eva"];
const nomeSorteado = sortearNome(participantes);

console.log(`Os participantes são: ${participantes.join(", ")}`);
console.log("------------------------");
console.log(`O nome sorteado é: ${nomeSorteado}`);
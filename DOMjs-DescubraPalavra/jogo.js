const letra = document.getElementById("letra");
const jogar = document.getElementById("jogar");
const verDica = document.getElementById("verDica");
const outPalavra = document.getElementById("outPalavra");
const outErros = document.getElementById("outErros");
const outDica = document.getElementById("outDica");
const outChances = document.getElementById("outChances");
const imgStatus = document.getElementById("imgStatus");
const outMensagemFInal = document.getElementById("outMensagemFInal");

let palavras = []
if (localStorage.getItem("palavras")) {
   palavras = localStorage.getItem("palavras").split(";");
} else {
  alert("Cadastre palavras para jogar!");
}
const dicas = localStorage.getItem("dicas").split(";");

const tamanho = palavras.length-1;
const NumAleatorio = Math.floor(Math.random() * tamanho);

let palavraSorteada = palavras[NumAleatorio].toUpperCase();
const dicaSorteada = dicas[NumAleatorio];
let novaPalavra = "";

const montarJogo = () => {
  for (i = 0; i < palavraSorteada.length; i++) {
    if (palavraSorteada.charAt(0) == palavraSorteada.charAt(i)) {
      novaPalavra += palavraSorteada.charAt(0);
    } else {
      novaPalavra += "_";
    }
  }
  outPalavra.textContent = novaPalavra;
};
const mostarDica = () => {
  const erros = outErros.textContent;

  if (erros.indexOf("*") >= 0) {
    alert("Você ja solicitou a dica...");
    letra.focus();
    return;
  }

  outDica.textContent = " * " + dicaSorteada;
  outErros.textContent = erros + "*";
  const chances = Number(outChances.textContent) - 1;
  outChances.textContent = chances;

  trocaStatus(chnace);
  verificarFim();

  letra.focus();
};
const trocaStatus = (chance) => {
  if (chance > 0) {
    imgStatus.src = "imagens/status" + chance + ".jpg";
  }
};
const jogarLetra = () => {
  const letraJogada = letra.value.toUpperCase();
  if (letraJogada == "" || letraJogada.length != 1) {
    alert("Informe UMA letra!");
    letra.focus();
    return;
  }
  let erros = outErros.textContent;
  const palavra = outPalavra.textContent;
  console.log( `${palavraSorteada}  `)
  if (palavraSorteada.indexOf(letraJogada) >= 0) {
    let novaPalavra = "";
    for (i = 0; i < palavraSorteada.length; i++) {
      if (palavraSorteada.charAt(i) == letraJogada) {
        novaPalavra += letraJogada;
      } else {
        novaPalavra += palavra.charAt(i);
      }
    }
    outPalavra.textContent = novaPalavra;
  } else {
    erros += letraJogada;
    outErros.textContent = erros;
    const chance = Number(outChances.textContent) - 1;
    outChances.textContent = chance;
    trocaStatus(chance);
  }
  verificarFim();
  letra.value = "";
  letra.focus();
};
const verificarFim= ()=>{
  let chances = Number(outChances.textContent)
  if(chances == 0 || chances < 0  ){
    outMensagemFInal.className = "display-3 fonteVermelho"
    outMensagemFInal.textContent = `Ah... é ${palavraSorteada}, Você perdeu!`
    concluirJogo()
  } else if (outPalavra.textContent == palavraSorteada){
    outMensagemFInal.className = "display-3 fonteAzul"
    outMensagemFInal.textContent = "Parabéns você GANHOU! "
    concluirJogo()
  }
}
const concluirJogo = ()=>{
  outDica.textContent="*Click em 'Iniciar Jogo' para jogar novamente!"
  letra.disabled = true
  jogar.disabled = true
  verDica.disabled = true
}
if (localStorage.getItem("palavras")) {
  montarJogo();
} else {
  alert("Cadastre Palavras para jogar o Jogo!");
  letra.disabled = true;
  jogar.disabled = true;
  verDica.disabled = true;
}

verDica.addEventListener("click", () => {
  mostarDica();
});
jogar.addEventListener("click", () => {
  jogarLetra();
});
letra.addEventListener("keypress", (tecla) => {
  if (tecla.keyCode == 13) {
    jogarLetra();
  }
});

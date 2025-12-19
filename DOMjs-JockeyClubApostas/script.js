//receber e armazenar apostas
//exiber apostas realizadas
//guardar local storege
//RESUMO, apresenta total de apostas em cada cavalo do jockey
//GANHADOR, pede o numero do cavalo ganhador faz os calculos e apresnta o resultado
//NOVO PAREO, apaga tudo do LocalStorege e reinicia as apostas

const form = document.querySelector("form");
const dados = document.getElementById("dados");
const tituloDados = document.getElementById("tituloDados");
const novoPareo = document.getElementById("navoPareo");
const resumo = document.getElementById("resumo");
const ganhador = document.getElementById("ganhador");
const mostraCavalos = document.getElementById("mostraCavalos");
const cavalos = ["Ferrari", "Pé de Pano", "Bahia", "Puro Sangue"];
const apostasArray = [];

let cav = "";
for (i = 0; i < cavalos.length; i++) {
  cav += `${cavalos[i]}(${i + 1}),`;
}
mostraCavalos.innerText = `${cav}`;

//------------------------------------------Funcões()=>
const validaForm = (ncavalo, valor) => {
  if (ncavalo == "" || valor == "") {
    return false;
  }
  const a = ncavalo - 1;
  const cavalo = cavalos[a];

  if (localStorage.getItem("cavalo") != null) {
    const localCavalo = localStorage.getItem("cavalo") + cavalo + ";";
    const localValor = localStorage.getItem("valor") + valor.toFixed(2) + ";";
    localStorage.setItem("cavalo", localCavalo);
    localStorage.setItem("valor", localValor);
    location.reload();
  } else {
    const localCavalo = cavalo + ";";
    const localValor = valor.toFixed(2) + ";";
    localStorage.setItem("cavalo", localCavalo);
    localStorage.setItem("valor", localValor);
    location.reload();
  }
};
const apresentaApostas = () => {
  if (localStorage.getItem("cavalo") != null) {
    const cavalos = localStorage.getItem("cavalo").split(";");
    const apostas = localStorage.getItem("valor").split(";");
    let conteudo = "";
    let i = 1;
    let total = "";
    for (i = 0; i < cavalos.length - 1; i++) {
      conteudo += `${i + 1}° - ${cavalos[i]}, R$${apostas[i]} \n`;
      total = i + 1;
      apostasArray.push({ cavalo: cavalos[i], aposta: apostas[i] });
    }
    tituloDados.innerText = `Total de ${total}, apostas realizadas:`;
    dados.innerText = `${conteudo}`;
    console.log(apostasArray);
  }
};
const mostraResumo = () => {
  let listaResumo = "";
  let valorTotal = 0;
  let cavalo1 = 0;
  let cavalo2 = 0;
  let cavalo3 = 0;
  let cavalo4 = 0;
  let ncavalo1 = 0;
  let ncavalo2 = 0;
  let ncavalo3 = 0;
  let ncavalo4 = 0;
  let total = 1;
  for (const item of apostasArray) {
    total++;
    if (item["cavalo"] == "" || item["cavalo"] == null) {
      valorTotal += 0;
    } else if (item["cavalo"] == "Ferrari") {
      ncavalo1++;
      cavalo1 += Number(item["aposta"]);
      valorTotal += Number(item["aposta"]);
    } else if (item["cavalo"] == "Bahia") {
      ncavalo2++;
      cavalo2 += Number(item["aposta"]);
      valorTotal += Number(item["aposta"]);
    } else if (item["cavalo"] == "Pé de Pano") {
      ncavalo3++;
      cavalo3 += Number(item["aposta"]);
      valorTotal += Number(item["aposta"]);
    } else if (item["cavalo"] == "Puro Sangue") {
      ncavalo4++;
      cavalo4 += Number(item["aposta"]);
      valorTotal += Number(item["aposta"]);
    }
  }
  listaResumo += `
  Foram realizadas ${total - 1} apostas:
  Valor total em apostas realizadas R$${valorTotal.toFixed(2)} 
  ${"_".repeat(50)}
  Quantidade de apostas e valor apostado individualmente em cada cavalo:
  -> ${ncavalo1} Ferrari - ${
    cavalo1 == 0
      ? "Nunhuma aposta foi feita nesse cavalo"
      : "-".repeat(40) + " R$" + cavalo1.toFixed(2)
  }
  -> ${ncavalo2} Bahia - ${
    cavalo2 == 0
      ? "Nunhuma aposta foi feita nesse cavalo"
      : "-".repeat(40) + " R$" + cavalo2.toFixed(2)
  }
  -> ${ncavalo3} Pé de Pano - ${
    cavalo3 == 0
      ? "Nunhuma aposta foi feita nesse cavalo"
      : "-".repeat(40) + " R$" + cavalo3.toFixed(2)
  }
  -> ${ncavalo4} Puro Sangue - ${
    cavalo4 == 0
      ? "Nunhuma aposta foi feita nesse cavalo"
      : "-".repeat(40) + " R$" + cavalo4.toFixed(2)
  }`;
  dados.innerText = listaResumo;
  console.log(apostasArray);
  tituloDados.innerText = ``;
};
const mostraGanhador = ()=>{
  const ganhador = prompt(`Qual o cavalo ganhador ${cav}`)
  if(ganhador == '1' ||ganhador == '4' ||ganhador == '3' ||ganhador == '2' ) {
    dados.innerText = ``;
    let resultado = ''
    const arrayGanhador = apostasArray.filter((item)=> item.cavalo == cavalos[ganhador-1])
    const totalCavalo = arrayGanhador.reduce((acumulador, item)=> acumulador + Number(item.aposta), 0)
    const toralAPostas = apostasArray.reduce((acumulador , item)=>acumulador + Number(item.aposta), 0)
    const valorPessoa = totalCavalo*0.9/(arrayGanhador.length)
  const ganhos =  (totalCavalo*0.9/(arrayGanhador.length)) >=0.01? `Cada ganhador da aposta recebera R$${valorPessoa.toFixed(2)}` : `Não houve ganhadores`
    tituloDados.innerText = `Cavalo ganhador ${cavalos[ganhador-1]} \n ${"-".repeat(50)}`;
    resultado += `*Apostas GERAIS realizadas: ${apostasArray.length} \n`
    resultado += `*Total GERAL em reais apostado R$${(toralAPostas).toFixed(2)} \n ${"-".repeat(50)}\n`
    resultado += `*Apostas feitas no GANHADOR: ${arrayGanhador.length} \n`
    resultado += `*Total apostado no ganhador ${cavalos[ganhador-1]}, R$${totalCavalo.toFixed(2)} \n`
    resultado += `*${ganhos}`


    dados.innerText = resultado
  } else {
    alert('Insira um numero de cavalo valido!')
  }
}
//------------------------------------------EventListeners()=>
form.addEventListener("submit", (ev) => {
  const ncavalo = form.numero.value;
  const valor = Number(form.valor.value);
  if (validaForm(ncavalo, valor) == false) {
    alert("Preencha os campos!");
    form.numero.focus();
  } else {
    alert(`Aposta realizada, com sucesso!`);
    form.reset();
  }
  ev.preventDefault();
});
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("cavalo") != null) {
    apresentaApostas();
  } else {
    console.log("Apostas vazias");
    form.numero.focus()
    tituloDados.innerText = `Nenhuma aposta realizada ainda!`;
  }
});
novoPareo.addEventListener("click", () => {
  localStorage.clear();
  location.reload();
  form.numero.focus()
});
resumo.addEventListener("click", () => {
  if (localStorage.getItem("cavalo") != null) {
    mostraResumo();
  } else {
    alert("Ainda não foi realizada nenhuma aposta!");
    form.numero.focus()
    tituloDados.innerText = `Nenhuma aposta realizada ainda!`;
  }
});
ganhador.addEventListener("click", ()=>{
  if (localStorage.getItem("cavalo") != null) {
    mostraGanhador();
  } else {
    alert("Ainda não foi realizada nenhuma aposta!");
    form.numero.focus()
    tituloDados.innerText = `Nenhuma aposta realizada ainda!`;
  }
})
const divPalco = document.getElementById("divPalco");
const form = document.querySelector("form");
const npolt = document.getElementById("numero");
const confirmReserva = document.getElementById("confirmaReserva");
const limparSala = document.getElementById("limpar");
const poltronas = 240;
const reservadas = [];

const criaPolt = () => {
  const ocupadas = [];

  if (localStorage.getItem("ocupadas")) {
    ocupadas = localStorage.getItem("ocupadas").split(";");
  }

  for (i = 1; i <= poltronas; i++) {
    const figure = document.createElement("figure");
    const img = document.createElement("img");

    if (ocupadas.includes(i)) {
      img.src = "./imagens/ocupada.jpg";
    } else {
      img.src = "./imagens/disponivel.jpg";
    }
    img.className = "poltrona";
    const figCap = document.createElement("figcaption");

    const zeros = i < 10 ? "00" : i < 100 ? "0" : "";
    const numero = document.createTextNode(`[${zeros}${i}]`);

    figCap.appendChild(numero);
    figure.appendChild(img);
    figure.appendChild(figCap);

    if (i % 24 == 12) {
      figure.style.marginRight = "60px";
    }
    divPalco.appendChild(figure);
    if (i % 24 == 0) {
      const br = document.createElement("br");
      divPalco.appendChild(br);
    }
  }
};

const reservaPolt = () => {
  const polt = Number(form.numero.value);

  if (polt < 0 || isNaN(polt) || polt > poltronas) {
    alert("Insira um número de poltronas válido!");
    form.numero.value = "";
    form.numero.focus();
    return;
  }
  const ocupadas = [];

  if (localStorage.getItem("ocupadas")) {
    ocupadas = localStorage.getItem("ocupadas").split(";");
  }
  if (ocupadas.includes(polt) >= 1) {
    alert(`Poltrona nº${polt}, já está ocupada!`);
    form.numero.value = "";
    form.numero.focus();
    return;
  }
  if (reservadas.includes(polt) >= 1) {
    alert(`Poltrona nº${polt}, já está reservada!`);
    form.numero.value = "";
    form.numero.focus();
    return;
  }
  const imgPolt = divPalco.getElementsByTagName("img")[polt - 1];
  imgPolt.src = "./imagens/reservada.jpg";
  reservadas.push(polt);
  form.numero.value = "";
  form.numero.focus();
};
const confirmaReserva = () => {
  if (reservadas.length == 0) {
    alert("Não há poltronas reservadas");
    form.numero.focus();
    return;
  }
  let ocupadas = "";
  if (localStorage.getItem("ocupadas")) {
    ocupadas += localStorage.getItem("ocupadas") + ";";
  }
  for (i = 0; i <= reservadas.length; i++) {
    ocupadas += reservadas[i] + ";";
    const imgPolt = divPalco.getElementsByTagName("img")[reservadas[i] - 1];
    imgPolt.src = "./imagens/ocupada.jpg";
  }
  reservadas = [];
  const salvar = `${ocupadas.substring(0, ocupadas.length - 1)}`;
  localStorage.setItem("ocupadas", salvar);
};
const limpaSala = () => {
  if (localStorage.getItem("ocupadas")) {
    if (confirm("Quer realmente LIMPAR a Sala?")) {
      localStorage.clear();
    }
    return;
  } else {
    alert("Não há poltronas Ocupadas");
    location.reload();
    form.numero.focus();
    return;
  }
};

criaPolt();
form.addEventListener("submit", (ev) => {
  reservaPolt();
  ev.preventDefault();
});
npolt.addEventListener("keypress", (tecla) => {
  if (tecla == 13) {
    //TECLA 13 é o ENTER
    reservaPolt();
  }
});
confirmReserva.addEventListener("click", () => {
  confirmaReserva();
});
limparSala.addEventListener("click", () => {
  limpaSala();
});

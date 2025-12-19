const form = document.querySelector("form");

form.addEventListener("submit", (ev) => {
  const palavra = form.palavra.value;
  const dica = form.dica.value;
  if (dica == "" || palavra == "" || palavra.indexOf(" ") >= 0) {
    alert("Preencha os campos, com palavra e dica valida!");
    form.palavra.focus();
    return;
  }
  if (localStorage.getItem("palavras")) {
    const palavrasLocal = localStorage.getItem("palavras") + palavra + ";";
    const dicasLocal = localStorage.getItem("dicas") + dica + ";";
    localStorage.setItem("palavras", palavrasLocal);
    localStorage.setItem("dicas", dicasLocal);
    alert(`Dica e palavra cadastradas! \n -${palavra} \n -${dica}`);
    form.palavra.value = ""; 
    form.dica.value = "";
    form.palavra.focus();
  } else {
    const palavrasLocal = palavra + ";";
    const dicasLocal = dica + ";";
    localStorage.setItem("palavras", palavrasLocal);
    localStorage.setItem("dicas", dicasLocal);
    alert(`Dica e palavra cadastradas! \n -${palavra} \n -${dica}`);
    form.palavra.value = "";
    form.dica.value = "";
    form.palavra.focus();
  }
  ev.preventDefault();
});
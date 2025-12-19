const tabelaPalavras = document.getElementById("tabelaPalavras");
const mostrar = document.getElementById("mostrar");
const checkTodos = document.getElementById("checkTodos");
const btnExclui = document.getElementById("excluir");

const mostraTabela = () => {
  if (localStorage.getItem("palavras")) {
    const palavras = localStorage.getItem("palavras").split(";");
    const dicas = localStorage.getItem("dicas").split(";");

    let linha = "";
    let coluna1 = "";
    let coluna2 = "";
    let coluna3 = "";

    for (i = 0; i < palavras.length-1; i++) {
      linha = tabelaPalavras.insertRow(-1);

      coluna1 = linha.insertCell(0);
      coluna2 = linha.insertCell(1);
      coluna3 = linha.insertCell(2);

      coluna1.textContent = palavras[i];
      coluna2.textContent = dicas[i];
      coluna3.innerHTML = "<input type='checkbox'>";
    }
  }
};
const removerPalavras = () => {
  const checkExcluir = tabelaPalavras.getElementsByTagName("input");
  let selecionado = false;

  for (i = 0; i < checkExcluir.length; i++) {
    if (checkExcluir[i].checked) {
      selecionado = true;
      break;
    }
  }
  if(!selecionado){
    alert('Não há palavras selecionadas para excluir!')
    return
  }
  if(confirm('Confirmar exclusão das palavras selecionadas?')){
    localStorage.removeItem("palavras")
    localStorage.removeItem("dicas")
  }
  let palavras = ""
  let dicas =""
  for(i=1;i<checkExcluir.length;i++){
    if(!checkExcluir[i].checked){
        palavras += tabelaPalavras.rows[i].cells[0].textContent + ";"
        dicas += tabelaPalavras.rows[i].cells[1].textContent + ";"
    }
  }
  if(palavras != ""){
    localStorage.setItem("palavras", palavras.substring(0, palavras.length-1))
    localStorage.setItem("dicas", dicas.substring(0, palavras.length-1))
  }
  for(i=checkExcluir.length-1;i>0; i--){
    if(checkExcluir[i].checked){
        tabelaPalavras.deleteRow(i)
    }
  }
  checkExcluir[0].checked = false 
};
mostrar.addEventListener("change", () => {
  if (mostrar.checked) {
    mostraTabela();
    btnExclui.className = "btn btn-danger exibe";
  } else {
    location.reload();
  }
});
checkTodos.addEventListener("change", () => {
  const checkExcluir = tabelaPalavras.getElementsByTagName("input");

  const status = checkTodos.checked;

  for (i = 0; i <= checkExcluir.length; i++) {
    checkExcluir[i].checked = status;
  }
});
btnExclui.addEventListener('click', ()=>{
    removerPalavras()
})
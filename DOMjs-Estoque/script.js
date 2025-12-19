//editar imagens apresentada no site---***
//editar quantidade---***
const form = document.querySelector("form");
const adicionar = document.getElementById("enviar");
const select = document.getElementById("select");
const excluiLista = document.getElementById("excluiLista");
const salvarLista = document.getElementById("salvarLista");
const h3lista = document.getElementById("h3lista");
const erroMspanTabelasg = document.getElementById("spanTabela");
const erroMsg = document.getElementById("erroMsg");
const conteudo = document.querySelector("#conteudo");
const excluirtabela = document.getElementById("excluirtabela");
const tabela = document.querySelector("table");
const arrayItens = [];
const arrayEstoque = [];
//FUNÇÕES
const selecItem = () => {
  const produtos = document.querySelectorAll("h5");
  let m = -1;
  for (i = 0; i < produtos.length; i++) {
    if (produtos[i].className == "select") {
      produtos[i].className = "nselect";
      m = i;
      break;
    }
  }
  if (m == produtos.length - 1) {
    m = -1;
  }
  produtos[m + 1].className = "select";
  //selecionar item
};
function validadaForm(nome, preco, quantidade) {
  //validar formulario
  let erros = "";
  if (nome != "" && preco != "" && quantidade != "") {
    const p = document.createElement("h5");
    const itemLista = `Nome: ${nome}, Preço: R$ ${preco}, Quant: ${quantidade} Unid.(s)`;
    const textLista = document.createTextNode(itemLista);
    p.appendChild(textLista);
    p.className;
    conteudo.appendChild(p);
    h3lista.innerHTML = "Produçaõ do dia";
    form.reset();
    form.nome.focus();
    erroMsg.innerText = ` `;
    arrayItens.push({ nome, preco, quantidade });
    // criar lisat com DOM
    //apresnetar lsita
  } else {
    erros += "Algum dos campos está vázio!";
  }
  if (erros != "") {
    erroMsg.innerText = `${erros}`;
    form.nome.focus();
  }
}
const excluirItem = () => {
  const itens = document.querySelectorAll("h5");
  let m = -1;
  itens.forEach((item, i) => {
    if (item.className == "select") {
      m = i;
      return;
    }
  });
  if (m == -1) {
    alert("Não há item para remover!");
  } else {
    conteudo.removeChild(itens[m]);
    arrayItens.splice(m, 1);
    console.log(arrayItens);
    //excluir item lista
    itens.forEach((item) => {
      item.className = "";
    });
    return;
  }
};
const salvaLocal = () => {
  let nomes = "";
  let precos = "";
  let quantidades = "";
  arrayItens.forEach((item) => {
    nomes += `${item.nome};`;
    precos += `${item.preco};`;
    quantidades += `${item.quantidade};`;
  });

  if (localStorage.getItem("nomes")) {
    const localNomes = localStorage.getItem("nomes") + nomes;
    const localPreco = localStorage.getItem("precos") + precos;
    const localquantidades = localStorage.getItem("quantidades") + quantidades;

    localStorage.setItem("nomes", localNomes);
    localStorage.setItem("precos", localPreco);
    localStorage.setItem("quantidades", localquantidades);
    atualizaTabela();
    alert(`Dados salvos no estoque!`);
    location.reload();
  } else {
    localStorage.setItem("nomes", nomes);
    localStorage.setItem("precos", precos);
    localStorage.setItem("quantidades", quantidades);
    atualizaTabela();
    alert(`Dados salvos no estoque!`);
    location.reload();
    //salvar iten no local sotoge
  }
};
const atualizaTabela = () => {
  if (localStorage.getItem("nomes").length != 0) {
    const nomes = localStorage.getItem("nomes").split(";");
    const precos = localStorage.getItem("precos").split(";");
    const quantidades = localStorage.getItem("quantidades").split(";");
    let i = "";
    nomes.forEach((a) => {
      i += `${a + 1};`;
    });
    for (i = 0; i <= nomes.length - 2; i++) {
      arrayEstoque.push({
        id: i + 1,
        nome: nomes[i],
        preco: precos[i],
        quantidade: quantidades[i],
      });
      const linha = tabela.insertRow(-1);
      const col0 = linha.insertCell(0);
      const col1 = linha.insertCell(1);
      const col2 = linha.insertCell(2);
      const col3 = linha.insertCell(3);
      const col4 = linha.insertCell(4);
      const col5 = linha.insertCell(5);
      col0.innerText = "";
      col1.innerText = i + 1;
      col2.innerText = nomes[i];
      col3.innerText = `R$${precos[i]}`;
      col4.innerText = quantidades[i];
      col5.innerHTML = `<i class="exclui" id="linha-${
        i + 1
      }" title="Excluir">&#10008</i>`;
      //criar tabela DOM
//apresnetar itens na tabela com DOM
    }
  }
};

//EventListener
form.addEventListener("submit", (ev) => {
  const nome = form.nome.value;
  const preco = Number(form.preco.value);
  const quantidade = form.quantidade.value;
  //recebr dados
  validadaForm(nome, preco.toFixed(2), quantidade);
  ev.preventDefault();
});
select.addEventListener("click", () => {
  const itens = document.querySelectorAll("h5");
  if (itens.length != 0) {
    selecItem();
  } else {
    alert("Não há itens na lista!");
    form.nome.focus();
  }
});
excluiLista.addEventListener("click", () => {
  const itens = document.querySelectorAll("h5");
  if (itens.length != 0) {
    excluirItem();
  } else {
    alert("Não há itens na lista!");
    form.nome.focus();
  }
});
salvarLista.addEventListener("click", () => {
  const itens = document.querySelectorAll("h5");
  if (itens.length != 0) {
    salvaLocal();
  } else {
    alert("Não há itens na lista!");
    form.nome.focus();
  }
});
excluirtabela.addEventListener("click", () => {
  if (confirm("Deseja realmente excluir estes dados?")) {
    localStorage.removeItem("nomes");
    localStorage.removeItem("precos");
    localStorage.removeItem("quantidades");
    location.reload();
    //resenta a pagina e apaga todos dados
  }
  //excluir itens da tabela e localstorege
});
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("nomes") != null) {
    atualizaTabela();
  }
  console.log(arrayEstoque);
});
tabela.addEventListener("click", (e) => {
  if (e.target.classList.contains("exclui")) {
    const linha = e.target.parentElement.parentElement.children[2].innerText;
    if (confirm(`Quer remover o intem ${linha} do ESTOQUE? `)) {
      e.target.parentElement.parentElement.remove();
      const i = arrayEstoque.filter(
        (objeto) =>
          objeto.id !=
          e.target.parentElement.parentElement.children[1].innerText
      );
      console.log(i);
      localStorage.removeItem("nomes");
      localStorage.removeItem("precos");
      localStorage.removeItem("quantidades");
      let nomes = "";
      let precos = "";
      let quantidades = "";
      i.forEach((item) => {
        nomes += `${item.nome};`;
        precos += `${item.preco};`;
        quantidades += `${item.quantidade};`;
      });
      localStorage.setItem("nomes", nomes);
      localStorage.setItem("precos", precos);
      localStorage.setItem("quantidades", quantidades);
      location.reload();
      atualizaTabela();
    }
  }
});

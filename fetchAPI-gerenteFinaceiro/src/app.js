import Trasition from "./Transition.js";
const form = document.getElementById("form");
const trasitions = [];
  const tableTrans = document.getElementById("table");
// GET/All
async function fetchTransitions() {
  const transitions = await fetch("http://localhost:3000/finances").then(
    (res) => res.json()
  );
  transitions.forEach(renderTransitions);
  calcBalence();
}

function renderTransitions(trasition) {
  const li = document.createElement("li");
  li.classList = "finance-row";
  const spanName = document.createElement("span");
  spanName.innerText = trasition.name;
  spanName.classList = "name-transition";
  const spanValue = document.createElement("span");
  spanValue.innerText = `${valueFormat(trasition.value)}`;
  spanValue.classList =
    trasition.value > 0 ? "positive-balance" : "negative-balance";
  const deleteBtn = addDeleteBtn(trasition.id);
  const updateBtn = addUpdateBtn(trasition);
  const divBtns = document.createElement('div')
  divBtns.classList= 'div-btns';
  divBtns.append(spanValue, updateBtn, deleteBtn)
  li.append(spanName, divBtns);
  tableTrans.appendChild(li);

  li.append(spanName,divBtns);
  tableTrans.appendChild(li);

  trasitions.push(trasition);
}
function calcBalence() {
  const balance = document.getElementById("balance");
  const som = trasitions.reduce(
    (acumulador, item) => (acumulador += item.value),
    0
  );
    balance.classList.remove('negative-balance')
  if(som < 0){
    balance.classList.add('negative-balance')
  }
  balance.textContent = `${valueFormat(som)}`;
}
function valueFormat(value) {
  const formateNumber = Intl.NumberFormat("pt-BR", {
    dateStyle: "long",
    currency: "BRL",
    style: "currency",
  });
  const amonut = formateNumber.format(value);
  return amonut;
}
function addDeleteBtn(id) {
  const deleteBtn = document.createElement("button");
  deleteBtn.classList = "deleteBtn";
  deleteBtn.innerText = "Deletar";
  deleteBtn.addEventListener("click", async () => {
    await fetch(`http://localhost:3000/finances/${id}`, { method: "DELETE" });
    deleteBtn.parentElement.remove();
    const transition = trasitions.findIndex((t) => t.id === id);
    trasitions.splice(transition, 1);
    trasitions.splice(0, trasitions.length);
    tableTrans.innerText = ''
    fetchTransitions()
    calcBalence();
  });
  return deleteBtn;
}
function addUpdateBtn(trasition) {
  const updateBtn = document.createElement("button");
  updateBtn.classList = "updateBtn";
  updateBtn.innerText = "Editar";
  updateBtn.addEventListener("click", async () => {
    form.id.value = trasition.id;
    form.name.value = trasition.name;
    form.description.value = trasition.description;
    form.value.value = trasition.value;
  });
  return updateBtn;
}
form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const id = form.id.value;
  const name = form.name.value;
  const description = form.description.value;
  const value = Number(form.value.value);
  if (name === "" || value == "") {
    document.getElementById("name").classList.add("obrigatorio");
    document.getElementById("value").classList.add("obrigatorio");
    return alert("Preencha os campos obrigatórios");
  }
  const transition = new Trasition(name, description, value);
  if (id) {
    const response = await fetch(`http://localhost:3000/finances/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "aplication/json",
      },
      body: JSON.stringify(transition),
    }); 
    trasitions.splice(0, trasitions.length);
    console.log(trasitions)
    tableTrans.innerText = ''
    fetchTransitions()
    calcBalence()
    form.reset();
  } else {
    const response = await fetch("http://localhost:3000/finances", {
      method: "POST",
      headers: {
        "Content-Type": "aplication/json",
      },
      body: JSON.stringify(transition),
    });
    form.reset();
    const saveTransition = await response.json();
    renderTransitions(saveTransition);
    console.log(trasitions);
    calcBalence();
    document.getElementById("name").classList.remove("obrigatorio");
    document.getElementById("value").classList.remove("obrigatorio");
  }
});
document.addEventListener("DOMContentLoaded", () => {
  fetchTransitions();
});

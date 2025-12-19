import PostIt from "./Post-it.js";

const form = document.querySelector("form");
const kambanContent = document.getElementById("kamban-content");
const tasks = {
  to_do: [],
  doing: [],
  done: [],
  late: [],
};

async function fetchTasks() {
  return await fetch("http://localhost:3000/post-it").then((res) => res.json());
}
// Busca as Taks no Banco de Dados e salva eleas em Objeto divididas nas 4 categorias
async function getTasks() {
  //limpa os arrays e o html das tasks, em seguida chama a função para geralos novamente e adiciona o novo
  tasks.to_do.splice(0, tasks.to_do.length);
  tasks.done.splice(0, tasks.done.length);
  tasks.doing.splice(0, tasks.doing.length);
  tasks.late.splice(0, tasks.late.length);
  document.getElementById(`kamban-to-do`).innerHTML = "";
  document.getElementById(`kamban-doing`).innerHTML = "";
  document.getElementById(`kamban-done`).innerHTML = "";
  document.getElementById(`kamban-late`).innerHTML = "";
  const resultTasks = await fetchTasks();
  const tasksArray = [];
  tasksArray.push(...resultTasks);
  tasksArray.forEach((item) => {
    if (item.status == "to-do") {
      tasks.to_do.push(item);
    } else if (item.status == "doing") {
      tasks.doing.push(item);
    } else if (item.status == "done") {
      tasks.done.push(item);
    } else {
      tasks.late.push(item);
    }
  });
  renderTasks();
}
//chama a função de renderização para cada umas das task so que de forma separada para cada uma das 4 categoia
function renderTasks() {
  tasks.to_do.forEach((item) => creatPostIts(item, "kamban-to-do"));
  tasks.doing.forEach((item) => creatPostIts(item, "kamban-doing"));
  tasks.done.forEach((item) => creatPostIts(item, "kamban-done"));
  tasks.late.forEach((item) => creatPostIts(item, "kamban-late"));
}
function creatPostIts(item, status) {
  const kamban = document.getElementById(`${status}`);
  const div = document.createElement("div");
  div.id = `postIt-${item.id}`;
  div.classList = `postIt-${item.status}`;
  const title = document.createElement("span");
  title.id = `postIt-title`;
  title.innerText = `Tarefa: ${item.title}`;
  const task = document.createElement("span");
  task.classList = `postIt-task`;
  task.innerText = `${item.task}`;
  const startDate = document.createElement("span");
  startDate.classList = `postIt-startDate`;
  startDate.innerText = `Data de Início: ${item.startDate}`;
  const endDate = document.createElement("span");
  endDate.classList = `postIt-endDate`;
  endDate.innerText = `Data de fim: ${item.endDate}`;
  const divBtns = document.createElement("div");
  divBtns.classList = "div-btns";
  const updateBtn = creteUpdateBtn(item.id);
  // Add Event no BTN UPDATE e ja preenche os formularios com os dados
  updateBtn.addEventListener("click", () => {
    form.reset();
    form.id.value = item.id;
    form.title.value = item.title;
    form.task.value = item.task;
    const check = document.getElementsByName(item.status);
    check.forEach((checkbox) => {
      checkbox.checked = true;
    });
    const datestart = item.startDate;
    form.startDate.value = datestart;
    const dateend = item.endDate;
    form.endDate.value = dateend;
  });
  const deleteBtn = creteDeleteBtn(item.id);
  deleteBtn.addEventListener("click", () => {
    if(confirm('Excluir tarefa? Confime: ')){deleteTask(item.id);}
  });
  divBtns.append(updateBtn, deleteBtn);
  div.append(title, task, startDate, endDate, divBtns);

  kamban.appendChild(div);
  kambanContent.appendChild(kamban);
}
// para sempre quando a página for carrgada as tarefas ja estarão sendo carregadas e visíveis
document.addEventListener("DOMContentLoaded", () => {
  getTasks();
});
// recebe o formulario com os dados da task a cadastrar
form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const id = form.id.value;
  const title = form.title.value;
  const task = form.task.value;
  const status = form.status.value? form.status.value : 'to-do';
  const startDate = form.startDate.value;
  const endDate = form.endDate.value;
  const postIt = new PostIt(title, task, status, startDate, endDate);
  if (form.title.value === "") {
    const inputTitle = document.getElementById("title");
    inputTitle.classList = "mandatory";
    const lableTitle = document.getElementById("inputTitleLable")
    lableTitle.innerText = "Título (obrigatório)";
    lableTitle.classList = 'inputTitleLable'
    
  } else {
    if (id) {
      updateTask(id, postIt);
    } else {
      //chama funçaõ para salvar os dados
      saveTask(postIt);
    }
  }
});
//salava os dados no banco de dados e ja atualiza as tasks da página
async function saveTask(item) {
  const requestPost = await fetch("http://localhost:3000/post-it", {
    method: "POST",
    body: JSON.stringify(item),
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log("CREATE");
  //atuliza as tasks da página
  getTasks();
}
function creteUpdateBtn(id) {
  const btn = document.createElement("button");
  btn.classList = 'btn-update'
  btn.innerText = "Atualizar";
  btn.id = `btn-update-${id}`;
  btn.classList = "btn-update";
  return btn;
}
function creteDeleteBtn(id) {
  const btn = document.createElement("button");
  btn.innerText = "Deletar";
  btn.classList = 'btn-delete'
  btn.id = `btn-delete-${id}`;
  btn.classList = "btn-delete";
  return btn;
}
// função para fazer Update de uma task no banco de dados
async function updateTask(id, task) {
  const requestPost = await fetch(`http://localhost:3000/post-it/${id}`, {
    method: "PUT",
    body: JSON.stringify(task),
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log("PUT");
  //atuliza as tasks da página
  getTasks();
}
async function deleteTask(id) {
  const requestPost = await fetch(`http://localhost:3000/post-it/${id}`, {
    method: "DELETE",
  });
  //atuliza as tasks da página
  getTasks();
  console.log("DELETE");
}

let requests = [
 
];
const form = document.querySelector("form");
const requestsArea = document.getElementById("requests");

form.addEventListener("submit", (ev) => {
    requestsArea.innerHTML =''
  validation();
  ev.preventDefault();
});

function createCard() {
  // gerar dom dos cards e exibir
  requests.forEach((item)=>{
    const divCard = document.createElement("div");
    divCard.className = "requestCard";
    const divImg = document.createElement("div");
    divImg.className = 'divImg'
    const iconCard = document.createElement("img");
    iconCard.src = "./incon01.png";
    iconCard.className = "requestCard-icon";
    const titleCard = document.createElement("h4");
    titleCard.innerText = `#${item.id} ${item.name}`;
    titleCard.className = "requestCard-title";
    const textCard = document.createElement("span");
    textCard.innerText = ` -Tipo de Pão: ${item.bread} \n -Hamburguer: ${item.main} \n -Salada(s): ${item.salad} \n -Forma de pagamento: ${item.pay} \n -Valor: R$ ${item.payValue}0 \n  `;
    textCard.className = "requestCard-textCard";
    const divBtn = document.createElement("div");
    divBtn.className = 'divBtn'
    const deleteCard = document.createElement('a')
    deleteCard.className = 'requestCard-btn'
    deleteCard.innerText = 'Exluir Pedido'
    deleteCard.id = `deleteCard-${item.id}`
    const editCard = document.createElement('a')
    editCard.className = 'requestCard-btn'
    editCard.innerText = 'Editar Pedido'
    editCard.id = `editCard-${item.id}`
    divImg.appendChild(iconCard);
    divCard.appendChild(divImg);
    divCard.appendChild(titleCard);
    divCard.appendChild(textCard);
    divBtn.appendChild(deleteCard, editCard);
    divBtn.appendChild( editCard);
    divCard.appendChild(divBtn);
    requestsArea.appendChild(divCard);})
  
}
function validation() {
  // receber formulário
  // armazenar dados
  const request = {};
  request.id = requests.length + 1;
  request.name = form.name.value;
  request.bread = form.bread.value;
  request.main = form.main.value;
  request.pay = form.payment.value;
  request.payValue = (Math.random() * (80 - 10) + 10).toFixed(1);
  let textSalad = "";
  document.querySelectorAll("input[name='salad']:checked").forEach((item) => {
    textSalad += `-${item.value},`;
  });
  request.salad = textSalad.slice(1, -1);

  console.log(request);
  form.reset();
  if (requests.unshift(request)) {
    //alert("Pedido Cadastrado");
    createCard();
  } else {
    alert("Erro ao cadastrar!");
  }
}
// Criar página de cadastro de pedidos formulário completinho DOM
// Adicionar informarções em array
// Exibir na tela em cards DOM
// Editar pedido
// Excluir pedido 
// Estilizar deixar bonito com CSS e responsivo 
// Se possível fazer um sisteminha de preços de acordo com os ingredientes do pedido
// Botão de aplicar um desconto nos pedidos
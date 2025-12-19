const inputCalc = document.getElementById("calc");
const inputResult = document.getElementById("result");
const copyBtn = document.getElementById("copy-btn");
const temeBnt = document.getElementById("temeBtn");
const clearBtn = document.getElementById("clear");
const numBtns = document.querySelectorAll(".btn-value");
const equalBtn = document.getElementById("equal");
const content = document.getElementById('content')
const root = document.querySelector(':root')

let calc = "";

const keys = [
  "(",
  ")",
  "/",
  "*",
  "-",
  "+",
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
  "1",
  "0",
  ".",
  "%",
  " ",
];

numBtns.forEach((item) => {
  item.addEventListener("click", () => {
    const value = item.dataset.value;
    inputCalc.value += value;
  });
});

clearBtn.addEventListener("click", () => {
  inputCalc.value = "";
  inputCalc.focus();
});

inputCalc.addEventListener("keydown", (ev) => {
  ev.preventDefault();
  if (keys.includes(ev.key)) {
    inputCalc.value += ev.key;
    return;
  }
  if (ev.key === "Backspace") {
    inputCalc.value = inputCalc.value.slice(0, -1);
  }
  if (ev.key === "Enter") {
    calculate();
  }
});
equalBtn.addEventListener("click", calculate);

function calculate() {
  inputResult.value = "EEROR!";
  inputResult.classList.add("error");
  const result = eval(inputCalc.value);
  inputResult.value = result;
  inputResult.classList.remove("error");
  inputResult.classList.remove("small-font");
  if (result == Infinity) {
    inputResult.classList.add("small-font");
    inputResult.value = "1º mandamento da Matemática não dividiras por 0";
    inputResult.classList.add("error");
  }
}
copyBtn.addEventListener("click", (ev) => {
  if (copyBtn.innerText == "Copy") {
    ev.target.classList.add("copy-sucess");
    copyBtn.innerText = "Copied!";
    navigator.clipboard.writeText(inputResult.value)
  } else{
    ev.target.classList.remove("copy-sucess");
    copyBtn.innerText = "Copy";
  }
});
temeBnt.addEventListener('click', ()=>{
    if(content.dataset.theme === 'dark'){
         root.style.setProperty("--color-cinza-escuro", 'whitesmoke')
         root.style.setProperty("--color-branca", 'rgb(41, 41, 41)')
         content.dataset.theme = 'ligth'
         temeBnt.innerText = 'Escuro ↺'
    } else{
         root.style.setProperty("--color-cinza-escuro", 'rgb(41, 41, 41)')
         root.style.setProperty("--color-branca", 'whitesmoke')
         content.dataset.theme = 'dark'
         temeBnt.innerText = 'Claro ↺'
    }
})

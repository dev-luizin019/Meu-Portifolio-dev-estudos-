const playerName = document.getElementById("playerName");
const retryBtn = document.getElementById("retryBtn");
const gameBox = document.querySelectorAll(".box");
const name1 = prompt("Nome do Jogador 1 (X)");
const name2 = prompt("Nome do Jogador 2 (O)");
playerName.innerText = `${name2} (O)`
let vez = "O";
const tab = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];
let round = 0;
const winPosition = [];

gameBox.forEach((item) => {
  item.addEventListener("click", setValue);
});
retryBtn.addEventListener("click", () => {
  if (confirm("Recarregar página")) {
    window.location.reload();
  }
});
function checkWin(name) {
  if (tab[0][0] && tab[0][0] === tab[0][1] && tab[0][0] === tab[0][2])
    winPosition.push("0.0", "0.1", "0.2");
  if (tab[1][0] && tab[1][0] === tab[1][1] && tab[1][0] === tab[1][2])
    winPosition.push("1.0", "1.1", "1.2");
  if (tab[2][0] && tab[2][0] === tab[2][1] && tab[2][0] === tab[2][2])
    winPosition.push("2.0", "2.1", "2.2");
  if (tab[0][0] && tab[0][0] === tab[1][0] && tab[0][0] === tab[2][0])
    winPosition.push("0.0", "1.0", "2.0");
  if (tab[0][1] && tab[0][1] === tab[1][1] && tab[0][1] === tab[2][1])
    winPosition.push("0.1", "1.1", "2.1");
  if (tab[0][2] && tab[0][2] === tab[1][2] && tab[0][2] === tab[2][2])
    winPosition.push("0.2", "1.2", "2.2");
  if (tab[0][0] && tab[0][0] === tab[1][1] && tab[0][0] === tab[2][2])
    winPosition.push("0.0", "1.1", "2.2");
  if (tab[0][2] && tab[0][2] === tab[1][1] && tab[0][2] === tab[2][0])
    winPosition.push("0.2", "1.1", "2.0");

  if (winPosition.length === 0 && round === 9) {
    result.innerText = `DEU VELHA!!!`;
    gameBox.forEach((item) => {
      item.classList.add("old");
    });
  }
  if (winPosition.length > 0) {
    vectory(name, winPosition);
  }
}
function vectory(name, winPosition) {
  const result = document.getElementById("result");
  result.innerText = `VENCEDOR: ${name}`;
  console.log(winPosition);
  winPosition.forEach((item) => {
    gameBox.forEach((boxWin) => {
      boxWin.removeEventListener("click", setValue);
      if (boxWin.dataset.value === item) {
        boxWin.classList.add("win");
      }
    });
  });
}
function setValue(ev) {
  round++;
  console.log(round);
  const item = ev.currentTarget;
  if (item.innerHTML != "O" && item.innerHTML != "X") {
    const positionTab = item.dataset.value;
    const splitpos = positionTab.split(".");
    const row = splitpos[0];
    const column = splitpos[1];
    if (vez === "O") {
      item.innerHTML = vez;
      vez = "X";
      playerName.innerText = `${name1} (X)`;
      tab[row][column] = "O";
      checkWin(`${name2} (O)`);
      console.log(winPosition);
    } else {
      item.innerHTML = vez;
      vez = "O";
      playerName.innerText = `${name2} (O)`;
      tab[row][column] = "X";
      checkWin(`${name1} (X)`);
      console.log(winPosition);
    }
  }
  console.table(tab);
}

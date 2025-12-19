document.querySelectorAll("#btndelete").forEach(item => {
  item.addEventListener("click", (ev) => {
        let confirma = confirm('Deletar')
    if (!confirma) {
      ev.preventDefault()
    }
  });
});
class Trasition {
  constructor(name, description, value) {
    this.name = name;
    this.description = description;
    this.value = value;
    const data = new Date();
    const formatada = Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short",
    });
    this.data = formatada.format(data)
  }
}
export default Trasition
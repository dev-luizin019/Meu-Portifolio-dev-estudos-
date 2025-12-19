const lists = [
  {
    id: '1',
    name: "Estudar",
    tasks: [
      {
        id: '1',
        name: "Matemática",
        status: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: "Lingua Portuguesa",
        status: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
    createdAt: new Date(),
    updateAt: new Date(),
  },
  {
    id: '2',
    name: "Fazer em Casa",
    tasks: [
      {
        id: '1',
        name: "Lavar Moto",
        status: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: "Limpar o chão",
        status: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
    createdAt: new Date(),
    updateAt: new Date(),
  },
];

const listModel = {
  // retorna todas as listas
  getLists() {
    return lists;
  },
  // returna a lista pelo ID
  getListById(id) {
    const list =lists.find((list) => list.id === id);
    return list;
  },
  // cria uma nova lista
  createList(name) {
    const list = {
      id: Date.now().toString(),
      name: name,
      tasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return list;
  },
  // salva lista no array lists
  saveList(list) {
    lists.unshift(list);
  },
  // faz update no list name, e no updatedAt da lista
  editList(id, newListName) {
    // encontra a lista desejada
    const list = lists.find((list) =>  list.id === id);
    console.log(list)
    //localiza index da lista
    const listindex = lists.findIndex((list) =>list.id === id);
    // exclui ela do array lists
    lists.splice(listindex, 1);
    // altera os atributos
    list.name = newListName;
    list.updatedAt = new Date();
    // add ela ao array lists de novo
    lists.unshift(list);
  },
  deleteList(id) {
    const listindex = lists.findIndex((list) =>list.id === id);
    lists.splice(listindex, 1);
  },
};
module.exports = { listModel, lists };

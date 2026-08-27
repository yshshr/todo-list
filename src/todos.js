export const TodoItem = class {
  constructor(title, description, dueDate, priority, notes, checkList) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
    this.checkList = checkList;
    this.completed = false;
  }
}

export const Project = class {
  constructor(title, description) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
  }

  #todos = [];

  addTodoItem(todoItem) {
    this.#todos.push(todoItem);
  }

  deleteTodoItem(id) {
    const delIndex = this.#todos.findIndex(todoItem => todoItem.id === id);
    this.#todos.splice(delIndex, 1);
  }

  queryTodoItem(id) {
    const todoItem = this.#todos.find((todoItem => todoItem.id === id));
    return Object.assign({},todoItem);
  }

  editTodoItem(todoItem) {
    const sourceTodoItem = this.#todos.find((item => todoItem.id === item.id));
    Object.assign(sourceTodoItem, todoItem);
  }

  completeTodoItem(todoItemId) {
    const todoItem = this.#todos.find(item => todoItemId === item.id);
    todoItem.completed = true;
  }

  queryAllTodoItem() {
    return this.#todos.map((todoItem) => {
      return {id: todoItem.id, title: todoItem.title, dueDate: todoItem.dueDate,
      priority: todoItem.priority,
      completed: todoItem.completed}
    })
  }

  getTodos() {
    return this.#todos;
  }
}
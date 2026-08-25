import { TodoItem,Project } from "./todos.js";

const projectController = (() =>{
  const projects = [];

  const createProject = (title, description)=> {
    projects.push(new Project(title, description));
  }

  const queryAllProjects = () => {
    return projects.map((project) => {
      return {id: project.id, title: project.title, description: project.description, todos: project.queryAllTodoItem()}       
    });
  }

  const createTodoItem = (projectId, title, description, dueDate, priority, notes, checklist) => {
    if(!projectId || projectId === ''){
      projectId = projects[0].id;
    }
    const project = queryProjectById(projectId);
    project.addTodoItem(new TodoItem(title, description, dueDate, priority, notes, checklist));
  }

  const queryTodoItemInfo = (projectId, todoItemId) => {
    const project = queryProjectById(projectId);
    return project.queryTodoItem(todoItemId);
  }

  const editTodoItem = (projectId,todoItemId,title, description, dueDate, priority, notes, checklist) => {
    const project = queryProjectById(projectId);
    const todoItem = {id: todoItemId, title, description, dueDate, priority, notes, checklist};
    project.editTodoItem(todoItem);
  }

  const deleteTodoItem = (projectId, todoItemId) => {
    const project = queryProjectById(projectId);
    project.deleteTodoItem(todoItemId);
  }

  function queryProjectById(projectId) {
    return projects.find(project => project.id === projectId);
  }

  return {createProject, queryAllProjects, createTodoItem, queryTodoItemInfo, editTodoItem, deleteTodoItem};
})();


projectController.createProject('默认','默认项目，您可以自己重新创建新的项目');

export default projectController;


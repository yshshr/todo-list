import { TodoItem,Project } from "./todos.js";
import { parseISO, format, compareDesc } from "date-fns";

const projectController = (() =>{
  const projects = [];
  let storage = window.localStorage;
  const priorityColor =  {
    0: 'red',
    1: 'yellow',
    2: 'blue'  
  }

  function setStorage() {
    const projectsObj = projects.map(project => {
      return Object.assign(project, {todos: project.getTodos()});
    });
    storage.setItem('projects', JSON.stringify(projectsObj));
  }

  const loadStorage = () => {
    const projectsStorage = storage.getItem('projects');

    if(projectsStorage) {
      const projectsArr = JSON.parse(projectsStorage, (key, value) => {
        if(key === 'dueDate' && value) {
          return new Date(value);
        }
        return value;
      });
      for (const projectObj of projectsArr) {
        const project = new Project();
        Object.assign(project, projectObj);
        delete project.todos;
        if(projectObj.todos) {
          for (const todoItem of projectObj.todos) {
            project.addTodoItem(Object.assign(new TodoItem(), todoItem));
          }
        }
        projects.push(project);
      }
    } else {
      createProject('默认','默认项目，您可以自己重新创建新的项目');
    }

  }

  const createProject = (title, description)=> {
    projects.push(new Project(title, description));
    setStorage();
  }

  const queryAllProjects = () => {
    return projects.map((project) => {
      const allTodoItem = project.queryAllTodoItem();
      allTodoItem.sort(todoItemComparator);      
      for (const todoItem of allTodoItem) {
        if(todoItem.dueDate) {
          todoItem.dueDate = format(todoItem.dueDate, 'yyyy/MM/dd HH:mm');
        }
        if(todoItem.priority) {
          todoItem.priorityColor = priorityColor[todoItem.priority];
        }
      }
      return {id: project.id, title: project.title, description: project.description, todos: allTodoItem}       
    });
  }

  function todoItemComparator(a, b) {
    if(a.priority && b.priority) {
      if(a.priority - b.priority === 0) {
        if(a.dueDate && b.dueDate) {
          return compareDesc(a.dueDate, b.dueDate);
        } else if(a.dueDate) {
          return -1;
        } else if (b.dueDate) {
          return 1;
        }
        return 0;
      }
      return a.priority - b.priority;
    } else if(a.priority) {
      return -1;
    } else if(b.priority) {
      return 1;
    } 
    return 0;
  }

  const createTodoItem = (projectId, title, description, dueDate, priority, notes, checklist) => {
    if(!projectId || projectId === ''){
      projectId = projects[0].id;
    }
    const project = queryProjectById(projectId);
    if(dueDate) {
      dueDate = parseISO(dueDate);
    }
    project.addTodoItem(new TodoItem(title, description, dueDate, priority, notes, checklist));
    setStorage();
  }

  const queryTodoItemInfo = (projectId, todoItemId) => {
    const project = queryProjectById(projectId);
    const todoItem = project.queryTodoItem(todoItemId);
    if(todoItem.dueDate) {
      todoItem.dueDate = format(todoItem.dueDate, "yyyy-MM-dd'T'HH:mm");      
    }
    return todoItem;
  }

  const editTodoItem = (projectId,todoItemId,title, description, dueDate, priority, notes, checklist) => {
    const project = queryProjectById(projectId);
    const todoItem = {id: todoItemId, title, description, dueDate, priority, notes, checklist};
    project.editTodoItem(todoItem);
    setStorage();
  }

  const deleteTodoItem = (projectId, todoItemId) => {
    const project = queryProjectById(projectId);
    project.deleteTodoItem(todoItemId);
    setStorage();
  }

  const completeTodoItem = (projectId, todoItemId) => {
    const project = queryProjectById(projectId);
    project.completeTodoItem(todoItemId);
    setStorage();
  }

  function queryProjectById(projectId) {
    return projects.find(project => project.id === projectId);
  }

  return {createProject, queryAllProjects, createTodoItem, queryTodoItemInfo, editTodoItem, deleteTodoItem, completeTodoItem, loadStorage};
})();


projectController.loadStorage();


export default projectController;


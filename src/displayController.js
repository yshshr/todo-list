import projectController from './projectController.js'

const displayController = (() => {
  const containerdiv = document.querySelector('#container');
  const projectsdiv = document.querySelector('#projects');
  const projectModal = document.querySelector('#project-dialog'); 
  const todoItemModal = document.querySelector('#todoItem-dialog');
  

  const displayProjects =() => {
    const allProjects = projectController.queryAllProjects();
    projectsdiv.innerHTML = '';
    allProjects.forEach(project => {
      const div = document.createElement('div');
      div.dataset.projectId = project.id;
      const h2 = document.createElement('h2');
      h2.textContent = project.title;
      div.appendChild(h2);
      const p = document.createElement('p');
      p.textContent = project.description;
      div.appendChild(p);
      const ul = document.createElement('ul');
      project.todos.forEach(todo => {
        const li = document.createElement('li');
        li.dataset.todoItemId = todo.id;
        const h3 = document.createElement('h3');
        h3.textContent = todo.title;
        li.appendChild(h3);
        const span = document.createElement('span');
        span.textContent = todo.dueDate;
        li.appendChild(span);
        ul.appendChild(li);
      })
      div.appendChild(ul);
      const createTodoItemBtn = document.createElement('button');
      createTodoItemBtn.textContent = '创建待做事项';
      createTodoItemBtn.addEventListener('click', createTodoItemHandler);
      div.appendChild(createTodoItemBtn);
      projectsdiv.appendChild(div);
    })
  }

  
  const createProjectBtn = document.createElement('button');
  createProjectBtn.textContent = '创建项目';
  createProjectBtn.addEventListener('click',createProjectHandler);

  containerdiv.appendChild(createProjectBtn);

  function createProjectHandler() {
    projectModal.showModal();  
  } 

  function createTodoItemHandler(e) {
    const projectdiv = e.target.parentElement;
    todoItemModal.dataset.projectId = projectdiv.dataset.projectId;
    todoItemModal.showModal();
  }

  const confirmBtn = document.querySelector('#project-dialog .confirm');
  confirmBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    const projectform = document.querySelector('#project-dialog form');
    const projectTitle = projectform.title.value;
    const projectDescription = projectform.description.value;
    projectController.createProject(projectTitle, projectDescription);
    displayProjects();
    projectModal.close();
  });

  const todoConfirmBtn = document.querySelector('#todoItem-dialog .confirm');
  todoConfirmBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const todoItemForm = document.querySelector('#todoItem-dialog form');
    const todoItemTitle = todoItemForm.title.value;
    const todoItemDescription = todoItemForm.description.value;
    const todoItemDueDate = todoItemForm.dueDate.value;
    const todoItemPriority = todoItemForm.priority.value;
    const todoItemNotes = todoItemForm.notes.value;
    projectController.createTodoItem(todoItemModal.dataset.projectId, todoItemTitle, todoItemDescription, todoItemDueDate, todoItemPriority, todoItemNotes);
    displayProjects();
    todoItemModal.close();
  });

  return {displayProjects};
})();


export default displayController;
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
        li.dataset.projectId = project.id;
        const h3 = document.createElement('h3');
        h3.textContent = todo.title;
        h3.style.backgroundColor = todo.priorityColor;
        li.appendChild(h3);
        const span = document.createElement('span');
        span.textContent = todo.dueDate;
        li.appendChild(span);
        const detailBtn = document.createElement('button');
        detailBtn.textContent = '详情';
        detailBtn.value = 'detail';
        detailBtn.addEventListener('click', todoItemDetailHandler);
        li.appendChild(detailBtn);
        const editBtn = document.createElement('button');
        editBtn.textContent = '修改';
        editBtn.value = 'edit';
        editBtn.addEventListener('click', todoItemDetailHandler);
        li.appendChild(editBtn);
        const delBtn = document.createElement('button');
        delBtn.textContent = '删除';
        delBtn.value = 'delete';
        delBtn.addEventListener('click', todoItemDeleteHandler);
        li.appendChild(delBtn);
        const completedBtn = document.createElement('button');
        if(todo.completed) {
          completedBtn.textContent = '已完成';
          completedBtn.style.backgroundColor = 'green';
          completedBtn.setAttribute('disabled', '');
        } else {
          completedBtn.textContent= '未完成';
          completedBtn.style.backgroundColor = 'yellow';
          completedBtn.addEventListener('click', todoItemCompletedHandler);
        }
        li.appendChild(completedBtn);
        li.classList.add('todoItem');
        ul.appendChild(li);
      })
      div.appendChild(ul);
      const createTodoItemBtn = document.createElement('button');
      createTodoItemBtn.textContent = '创建待做事项';
      createTodoItemBtn.addEventListener('click', createTodoItemHandler);
      div.appendChild(createTodoItemBtn);
      div.classList.add('projectCard');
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
    todoItemModal.removeAttribute('data-todo-item-id');
    const todoItemForm = todoItemModal.children[0];
    const formElements = todoItemForm.elements;
    switchFormControlsStatus(formElements, false);
    todoItemForm.reset();
    todoItemModal.showModal();
  }

  function todoItemDetailHandler(e) {
    const btn = e.target;
    const todoItem = btn.parentElement;
    todoItemModal.dataset.projectId = todoItem.dataset.projectId;
    const todoItemInfo= projectController.queryTodoItemInfo(todoItem.dataset.projectId, todoItem.dataset.todoItemId);
    const todoItemForm = todoItemModal.children[0];
    const formElements = todoItemForm.elements;
    formElements['title'].value = todoItemInfo.title;
    formElements['description'].value = todoItemInfo.description;
    formElements['dueDate'].value = todoItemInfo.dueDate;
    formElements['priority'].value = todoItemInfo.priority;
    formElements['notes'].value = todoItemInfo.notes;
    if(btn.value === 'edit') {
      switchFormControlsStatus(formElements, false);
      todoItemModal.dataset.todoItemId = todoItem.dataset.todoItemId;
    } else {
      switchFormControlsStatus(formElements, true);
    }
    todoItemModal.showModal();
  }

  function todoItemDeleteHandler(e) {
    const todoItem = e.target.parentElement;
    const h3 = todoItem.children[0];
    const ifdelete = prompt(`确定要删除${h3.textContent}?`,'删除');
    if(ifdelete) {
      projectController.deleteTodoItem(todoItem.dataset.projectId, todoItem.dataset.todoItemId);
      displayProjects();
    }
  }

  function todoItemCompletedHandler(e) {
    const todoItem = e.target.parentElement;
    projectController.completeTodoItem(todoItem.dataset.projectId, todoItem.dataset.todoItemId);
    displayProjects();
  }

  function switchFormControlsStatus(formElements, disabled = true) {
    for(const element of formElements) {
      if(element.tagName === 'BUTTON' && element.value === 'cancel'){
        continue;
      }
      if(disabled) {
        element.setAttribute('disabled', '');
      } else {
        element.removeAttribute('disabled');
      }
    }
  }

  const confirmBtn = document.querySelector('#project-dialog .confirm');
  confirmBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    const projectform = document.querySelector('#project-dialog form');
    const formelements = projectform.elements;
    const projectTitle = formelements['title'].value;
    const projectDescription = formelements['description'].value;
    projectController.createProject(projectTitle, projectDescription);
    displayProjects();
    projectform.reset();
    projectModal.close();
  });

  const todoConfirmBtn = document.querySelector('#todoItem-dialog .confirm');
  todoConfirmBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const todoItemForm = document.querySelector('#todoItem-dialog form');
    const formelements = todoItemForm.elements;
    const todoItemTitle = formelements['title'].value;
    const todoItemDescription = formelements['description'].value;
    const todoItemDueDate = formelements['dueDate'].value;
    const todoItemPriority = formelements['priority'].value;
    const todoItemNotes = formelements['notes'].value;
    const todoItemId = todoItemModal.dataset.todoItemId;
    if(todoItemId) {
      projectController.editTodoItem(todoItemModal.dataset.projectId, todoItemId,todoItemTitle, todoItemDescription, todoItemDueDate, todoItemPriority, todoItemNotes);
    } else {
      projectController.createTodoItem(todoItemModal.dataset.projectId, todoItemTitle, todoItemDescription, todoItemDueDate, todoItemPriority, todoItemNotes);
    }

    displayProjects();
    todoItemForm.reset();
    todoItemModal.close();
  });

  return {displayProjects};
})();


export default displayController;
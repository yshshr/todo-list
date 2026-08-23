import "./style.css";
import projects from "./projectController.js"


projects.createTodoItem('','散步','散散步','19:30',1);
projects.createProject('喝水','每天至少2L水');
const allprojects = projects.queryAllProjects();
projects.createTodoItem(allprojects[1].id,'早茶','起床后来一杯','7:30',2);
const allprojects1 = projects.queryAllProjects();

const teatodo = projects.queryTodoItemInfo(allprojects1[1].id, allprojects1[1].todos[0].id);
projects.editTodoItem(allprojects1[1].id, {id:teatodo.id,priority: 0});
const teatodo1 = projects.queryTodoItemInfo(allprojects1[1].id, allprojects1[1].todos[0].id);

console.table(allprojects1);
console.log(teatodo1);

projects.deleteTodoItem(allprojects1[1].id, allprojects1[1].todos[0].id);

const allprojects2 = projects.queryAllProjects();
console.table(allprojects2);
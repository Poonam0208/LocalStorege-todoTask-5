let cl = console.log;


if(localStorage.getItem('todoArr')){
    todoArr = JSON.parse(localStorage.getItem('todoArr'))
}else{
    todoArr = [];
}

const ControltodoItem = document.getElementById('todoItem');
const todoForm = document.getElementById('todoForm');
const todoAddBtn = document.getElementById('todoAddBtn');
const todoUpdateBtn = document.getElementById('todoUpdateBtn')

function snackbar(msg, iconValue){
    Swal.fire ({
        title : msg,
        icon  : iconValue,
        timer : 3000,

    })
}


function CreateList (arr){
    let result = '<ul class="list-group">'

    arr.forEach(ele=>{
        result += `
                     <li id = "${ele.todoId}" class="list-group-item d-flex justify-content-between align-item-center">
                                <strong>${ele.todoItem}</strong>
                    
                            <div>
                                <i onclick= "onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                                 <i onclick ="onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                              
                            </div>
                      </li>
        `
        result += '</ul>'

        const TodoContainer = document.getElementById('TodoContainer');
        TodoContainer.innerHTML = result
    })

}
CreateList(todoArr)


function onTodoSubmit (eve){
     eve.preventDefault();

     let TODO_OBJ = {
        todoItem : ControltodoItem.value,
        todoId : Date.now().toString()
     }

     todoForm.reset();

    todoArr.push(TODO_OBJ);
    localStorage.setItem('todoArr', JSON.stringify(todoArr))

    let li = document.createElement('li');
    li.id = TODO_OBJ.todoId

    li.className = `list-group-item d-flex justify-content-between align-item-center`

    li.innerHTML = `
                      <strong>${TODO_OBJ.todoItem}</strong>
                    
                            <div>
                                <i onclick= "onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                                 <i onclick ="onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                              
                            </div>
    `

    let ul = document.querySelector('#TodoContainer ul')
    ul.append(li)
}


function onRemove(ele){
    let REMOVE_ID = ele.closest('li').id
    let getConfirmetion = confirm(`Are you sure, you want to  todoItem with todoId ${REMOVE_ID}`)
  if(getConfirmetion){
    let getIndex = todoArr.findIndex(t => t.todoId === REMOVE_ID)

    todoArr.splice(getIndex,1)

    localStorage.setItem('todoArr',JSON.stringify(todoArr) )
    ele.closest('li').remove();
    snackbar(`The new Item ${ REMOVE_ID} are Remove sucessfully!!`, `success`)
  }
}

function onEdit(ele){
    let EDIT_ID = ele.closest('li').id
    localStorage.setItem('EDIT_ID', EDIT_ID)

    let EDIT_OBJ = todoArr.find(t=> t.todoId === EDIT_ID )
    ControltodoItem.value = EDIT_OBJ.todoItem
    todoAddBtn.classList.add('d-none')
    todoUpdateBtn.classList.remove('d-none')
}


function OnTodoUpdate(){
    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    let UPDATE_OBJ = {
        todoItem : ControltodoItem.value,
        todoId : UPDATE_ID
    }
    todoForm.reset()

    let getIndex = todoArr.findIndex(t=> t.todoId === UPDATE_ID)
    todoArr[getIndex] = UPDATE_OBJ
    localStorage.setItem('todoArr', JSON.stringify(todoArr))
    todoAddBtn.classList.remove('d-none')
    todoUpdateBtn.classList.add('d-none');

    let li = document.getElementById(UPDATE_ID).firstElementChild
    li.innerText = UPDATE_OBJ.todoItem
    snackbar(`The Item ${UPDATE_ID} Updated Successfully !!!`, `success`);
}


todoForm.addEventListener('submit', onTodoSubmit)
 todoUpdateBtn.addEventListener('click',OnTodoUpdate)
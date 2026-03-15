 const form = document.querySelector('form');
  const list = document.querySelector('#tasks');
  const task = document.querySelector('#new-task'); 

  const STORAGE_KEY = 'demo-to-do-tasks';
  console.trace('Script loaded');
  function sortTasksByDate(tasks) {
  return tasks.sort((a, b) => {
    return b.date - a.date;
  });
}

  const updateList = () => {
    localStorage.setItem(
      STORAGE_KEY, 
      JSON.stringify(tasks)
    );
     
   let todo= [];
   let done =[];

  for (const id in tasks) {
    if (tasks[id].status === 'done') {
      done.push({
        text: tasks[id].text,
        date: tasks[id].date,
        id
      });
    } else {
      todo.push({
        text: tasks[id].text,
        date: tasks[id].date,
        id
      });
    }
  }
  
  todo = sortTasksByDate(todo);
  done = sortTasksByDate(done);

  let out = '';

  if(todo.length){
      out += '<li class="divider">To do</li>';
      for (const item of todo) {
        out += `
        <li class="task">
            <label title="Complete task">          
                <input type="checkbox"  
                value="${item.id}" class="box"
                title="Complete task">
                <span class="text">${item.text}</span>
            </label> 
            <div id="chart-${item.id}" data-chart-type="bar" data-source="sales"></div>
            <button type="button" data-task="${item.id}" 
             data-text-message="${item.text}" class="delete" title="Delete task">╳</button>
           
        </li>`
      }
    }else{
      out += '<li class="divider">No tasks defined</li>';
    }
    if(done.length){
      out += '<li class="divider">Completed</li>';
      for (const item of done) {
        out += `
        <li class="task completed">
            <label title="Reopen task">          
                <input type="checkbox" 
                checked 
                class="box" value="${item.id}"
                title="Reopen task">
                <span class="text">${item.text}</span>
            </label>
            <div id="chart-${item.id}" data-chart-type="bar" data-source="sales"></div>
            <button id="deleteBtn" type="button" data-task="${item.id}" 
            data-text-message="${item.text}" class="delete" title="Delete task">╳</button>
        </li>`
      }
    }            
    list.innerHTML = out;
    console.log(out);
  
  };

  const escapeHTML = str => {
  var p = document.createElement("p");
  p.appendChild(document.createTextNode(str));
  return p.innerHTML;
  } 

  const uniqueID = () => {
    return Math.random().toString(36).substring(2, 9);
  }


const addTask = e => {
  if (task.value) {
    const text = escapeHTML(task.value);
    const id = uniqueID();

    if (!tasks[id]) {
      console.info(`Adding task ${id}: ${text}`);
      tasks[id] = { 
        status: 'active', 
        date: Date.now(), 
        text: text };
      updateList();
      task.value = '';
    } else {
      console.warn(`Task ID ${id} already exists`);
    }
  }
  e.preventDefault();

  task.focus();
};

const changeTask = e => {
  let t = e.target;
  const el = document.getElementById(`chart-${t.dataset.task}`);
  

  // Deleting a task.
  if (t.dataset.task) {
    console.info(`Removing tasks: ${t.dataset.task}`);
    console.log(`task : ${t.dataset.task} +  with text: ${t.dataset.textMessage}`);
    console.log(`el.dataset.chartType : ${el.dataset.chartType} +  with source: ${el.dataset.source}`);
    delete tasks[t.dataset.task];
    updateList();
    
    e.preventDefault();
  }

  // Change a task's state.
  if (t.nodeName.toLowerCase() === 'input') {
    console.log(`Marking task ${t.value} as ${t.checked ? 'done' : 'active'}`);

    tasks[t.value].status = t.checked ? 'done' : 'active';
    tasks[t.value].date = Date.now();
    updateList();
    e.preventDefault();
  }
}
  let tasks = localStorage.getItem(STORAGE_KEY) ? 
      JSON.parse(localStorage.getItem(STORAGE_KEY)) : {};

  // if(tasks.length && !tasks[0].status){
  //       tasks={};
  //     }

    updateList(tasks)

    list.addEventListener('click', changeTask);
    form.addEventListener('submit', addTask);
//   



  // const todoList = document.getElementById('todo-list');
  // const completedList = document.getElementById('completed-list');
  // list.addEventListener('click', function(event) {
  //   if (event.target.tagName === 'LI') {
  //     const completedTask = event.target;
  //     completedList.appendChild(completedTask);
  //   }
  //   if (event.target.tagName === 'BUTTON') {
  //     const taskToDelete = event.target.parentElement;
  //     console.log(taskToDelete);
  //     taskToDelete.remove();
  //   }
  // });
  // completedList.addEventListener('click', function(event) {
  //   if (event.target.tagName === 'LI') {
  //     const completedTask = event.target;
  //     todoList.appendChild(completedTask);
  //   }
  //       if (event.target.tagName === 'BUTTON') {
  //     const taskToDelete = event.target.parentElement;
  //     console.log(taskToDelete);
  //     taskToDelete.remove();
  //   }
  // });


//   const deleteTask = document.getElementById('deleteTask');
//   deleteTask.addEventListener('click', function(event) {
//     console.log(event.target);
//     if (event.target.id.contains('delete')) {
//       const taskToDelete = event.target.parentElement;
//       taskToDelete.remove();
//     }
//   });

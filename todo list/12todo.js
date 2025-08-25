let todo = [];
renderHtml();

function renderHtml() {
  let todoHtml = '';
  const divElement = document.querySelector('.js-div');
  for (let i = 0; i < todo.length; i++){
    let addHtml = `
    <div>
    ${todo[i][0]} 
    </div>    
    <div>
    ${todo[i][1]} 
    </div>
     <button onclick='todo.splice(${i},1);renderHtml();
    ' class='delete'>
    Delete
    </button>
    `;
    todoHtml += addHtml;
  }
  divElement.innerHTML = todoHtml;

}

function addItem() {

  const inputElement = document.querySelector('.js-input');
  const dateElement = document.querySelector('.js-date');
  todo.push([inputElement.value,dateElement.value]);
  inputElement.value = '';
  dateElement.value = '';
  renderHtml();


}



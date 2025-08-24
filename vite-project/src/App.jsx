import { useState } from 'react'
import './App.css'

function App() {
  let [todoList, saveTodoList] = useState([]);

  let saveToDoList=(event)=>{
    let toname = event.target.value;
    if(!todoList.includes(toname)){
      let finalDoList=[...todoList,toname]
      setTodoList(finalDoList)
    }else{
      alert("ToDo name already exists...")
    }

    event.preventDefault();
  }
  let list = todoList.map((value,index) => {
    return (
      <ToDoListItems value={value} key={index} indexNumber={index} todoList={todoList}/>
    )
  })
  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={saveToDoList}> 
        <input type="text" name='toname'/>
        <button>Save</button>
      </form>
      <div className='outerdiv'>
        <ul>
           {list}
        </ul>
      </div>
    </div>
  )
}

export default App

function ToDoListItems({value}){
  return (
     <li>{value}<span>&times;</span></li>
  )
}
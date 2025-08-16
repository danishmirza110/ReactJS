import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
// import TodoItem1 from "./components/TodoItem1";
// import TodoItem2 from "./components/TodoItem2";
import TodoItem from "./components/TodoItem";
import TodoItems from "./components/TodoItems";
import WelcomeMsg from "./components/WelcomeMsg";

function App() {
  const initialTodoItems=[]

const [todoItems,setTodoItems]=useState(initialTodoItems);
const handleNewItem=(itemName,itemDueDate)=>{
  console.log(`item Name: ${itemName} date:${itemDueDate}`)
  const newTodoItems=[...todoItems,{name:itemName,
    dueDate:itemDueDate,
  }]
  setTodoItems(newTodoItems);
}

const handleDeleteItem=(todoItemName)=>{
  const newTodoItems=todoItems.filter(item=>item.name!==todoItemName);
  setTodoItems(newTodoItems);
  console.log(`Item deleted ${todoItemName}`);
}

  return (
    <>
      <center className="todo-container">
        <AppName></AppName>
        <AddTodo onNewItem={handleNewItem}/>
        {todoItems.length===0&&<WelcomeMsg></WelcomeMsg>}
        <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem}></TodoItems>

      </center>
    </>
  );
}

export default App;

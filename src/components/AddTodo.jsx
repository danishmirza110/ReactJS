import React, { useState } from 'react'

const AddTodo = ({onNewItem}) => {
  const [todoName,setTodoName]=useState();
  const [dueDate,setDueDate]=useState();
  const handleNameChange=(event)=>{
   setTodoName(event.target.value)
  }
  const handleDateChange=(event)=>{
  setDueDate(event.target.value)
}
const handleButtonClicked=()=>{
  onNewItem(todoName,dueDate);
  setDueDate("");
  setTodoName("");
}

  return (
            <div className="container text-center">
          <div class="row kg-row">
            <div class="col-6">
              <input type="text" value={todoName} placeholder="Enter todo Here"onChange={handleNameChange} />
            </div>
            <div class="col-4 ">
              <input type="date" value={dueDate} onChange={handleDateChange} />
            </div>
            <div class="col-2">
              <button type="button" class="btn btn-success kg-button" onClick={handleButtonClicked}>
                Add
              </button>
            </div>
          </div>
          </div>
  )
}

export default AddTodo;

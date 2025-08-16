import React from "react";
import TodoItem from "./TodoItem"
import styles from "./Todoitems.module.css"

const TodoItems = ({ todoItems,onDeleteClick }) => {
  return (
    <div className={styles.itemContainer}>
      {todoItems.map(item=>
       <TodoItem onDeleteClick={onDeleteClick } todoDate={item.dueDate} todoName={item.name} />)}
    </div>
  );
};

export default TodoItems;

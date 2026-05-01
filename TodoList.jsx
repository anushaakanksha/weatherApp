import {useState} from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList (){

  let [todos, setTodos]=useState([{task: "sample-task" , id: uuidv4() , isDone :false}]);
  let[ newTodo,setNewTodo]=useState("");

  let addNewTask=()=>{
   setTodos((prevTodos)=>{
    return [...prevTodos, {task:newTodo,id:uuidv4() ,isDone :false}]
   });
  };

  let updateTodoValue=(event )=>{
    setNewTodo(event.target.value);
  };

  let DeleteTask=(id)=>{
 setTodos((prevTodos) =>
  prevTodos.filter((todo) => todo.id !== id)
);
  }
 

let markAsDoneall=()=>{
setTodos((todos)=>(
  todos.map((todo)=>{
    return{
      ...todo,
        isDone: true,
    };
  })
)

)
};

let markAsDone=(id)=>{
  setTodos((todos)=>(
  todos.map((todo)=>{
    if(todo.id==id){
     return{
       ...todo,
       isDone: true,
     
    };
    }else{
      return todo;
    }
   
  })
)

)
}

  return (
   <div>
    <input placeholder="Add a task " value={newTodo} onChange={updateTodoValue} ></input><br></br>
    <button onClick={addNewTask}>Add Task </button>
     <br></br>
     <br></br>
     <br></br>
     <br></br>

     <hr></hr>
    <p>Tasks To-Do!
    </p>
     <ul>
        {todos.map((todo) => (
        
          <li key={todo.id}>
             <span style={todo.isDone ? {textDecorationLine:"line-through"} :{}}>{todo.task}</span>
             &nbsp;  &nbsp;   &nbsp;   &nbsp; 
             <button onClick={()=>DeleteTask(todo.id)}>Delete</button>
             <button onClick={()=>markAsDone(todo.id)}>Mark As Done </button>
             </li>
        ))}
      </ul>
      <br></br>
      <button onClick={markAsDoneAll}>Mark As Done ALL</button>

   </div>
  )
}

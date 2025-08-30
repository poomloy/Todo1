import Todo from "./components/Todo";
import Form from "./components/From";
import FilterButton from "./components/FilterButton";
import { useState } from "react";
import { nanoid } from "nanoid";

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

function App(props) {
  const [tasks, setTasks] = useState(props.tasks);
  
  const [filter, setFilter] = useState("All")
  function editTask(id, newName) {
      const editTaskList = tasks.map((task) => {
    // if this task has the same ID as the edited task
    if (id === task.id) {
        // use object spread to make a new object
        // whose `completed` prop has been inverted
        return { ...task, name: newName};
      }
      return task;
    });
    setTasks(editTaskList);
    // console.log(updatedTasks);
  }

  function deleteTask(id) {
    console.log(id);
    const remainingTasks = tasks.filter((taska) => id !== taska.id);
    setTasks(remainingTasks);
    console.log(tasks);
  }
  
  function toggleTaskCompleted(id) {
      const updatedTasks = tasks.map((task) => {
    // if this task has the same ID as the edited task
    if (id === task.id) {
        // use object spread to make a new object
        // whose `completed` prop has been inverted
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
    // console.log(updatedTasks);
  }
  // console.log(props.tasks);
  const taskList = tasks
      .filter(FILTER_MAP[filter])
      .map((task) => (
      <Todo 
      id={task.id} 
      name={task.name} 
      completed={task.completed}
      key={task.id}
      toggleTaskCompleted={toggleTaskCompleted}
      deleteTask={deleteTask}
      editTask={editTask}      
      />
  ));
  const FILTER_NAMES = Object.keys(FILTER_MAP);
  const filterList = FILTER_NAMES.map((name) => (
    <FilterButton 
    key={name} 
    name={name} 
    isPressed={name === filter}
    setFilter={setFilter}
    
    />
  ))

  const tasksNoun = taskList.length !== 1 ? "tasks" : "task";
  const headingText = `${taskList.length} ${tasksNoun} remaining`; 

  function addTask(name2){
    // alert(name2);
    const newTask = { id: `todo-${nanoid()}` , name:`${name2 !="" ? name2:"HellNo"}`, completed:true };
    setTasks([...tasks, newTask]);
    console.log(name2);
    console.log(tasks);
  }

  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>
      {/* From */}
      <Form onGogo={addTask} />

      <div className="filters btn-group stack-exception">

      {/* Filter */}
        {/* <FilterButton nameFil="All" />
        <FilterButton nameFil="Active" />
        <FilterButton nameFil="Completed" /> */}
        {filterList}

      </div>
      <h2 id="list-heading">{headingText}</h2>
      <ul
        role="list"
        className="todo-list stack-large stack-exception"
        aria-labelledby="list-heading">
        {/* <Todo name = "Eat" id="todo-0" />
        <Todo name = "Sleep" id="todo-1" completed />
        <Todo name = "Repeat" id="todo-2" /> */}
        {taskList}
      </ul>
    </div>
  );
}

export default App;

import './App.css'
import {useState} from "react";
import AddTaskForm from "./AddTaskForm.tsx";
import Task from "./Task.tsx";

const App = () => {
    const [tasks, setTasks] = useState([
        {text: 'Do homework', id: 1},
        {text: 'walking', id: 2},
        {text: 'read a book', id: 3},
    ]);


    return (
        <>
        <AddTaskForm/>
            {tasks.map((task) => {
                return (
                    <Task text={task.text}/>
                )
            })}
        </>
    )
};

export default App

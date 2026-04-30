import './App.css'
import {type ChangeEvent, useState} from "react";
import AddTaskForm from "./AddTaskForm.tsx";
import Task from "./Task.tsx";

interface TypeTasks  {
    text: string,
    id: number,
}

const App = () => {
    const [tasks, setTasks] = useState <TypeTasks[]>([
        {text: 'Do homework', id: 1},
        {text: 'walking', id: 2},
        {text: 'read a book', id: 3},
    ]);

    const [currentTask, setCurrentTask] = useState('');


    const inputChange = (event: ChangeEvent<HTMLInputElement>) => {
        setCurrentTask(event.target.value);
    }

    const addTask = () => {
        if (currentTask.trim() === '') {
            return alert('Заполните поле задач');
        }
        const randomNumber = Math.floor(Math.random() * 5000);
        const newTask = {
            text: currentTask,
            id: randomNumber
        }
        setTasks([...tasks, newTask]);
        setCurrentTask('');
    }

    const deleteTask = (id: number) => {
        const task = tasks.filter(person => person.id !== id);
        setTasks(task);
    }


    return (
        <>
            <AddTaskForm onChange={inputChange} value={currentTask} addClick={addTask}/>

            {tasks.map((task) => {
                return (
                    <Task key={task.id} text={task.text} removeClick={() => deleteTask(task.id)} />
                )
            })}
        </>
    )
};

export default App

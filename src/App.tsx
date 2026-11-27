import { type ChangeEvent, type SyntheticEvent, useEffect, useState } from 'react';
import AddTaskForm from './AddTaskForm/AddTaskForm.tsx';
import Task from './Task/Task.tsx';
import './App.css';

interface TaskItem {
    id: string;
    text: string;
    isDone: boolean;
}

const initialTasks: TaskItem[] = [
    { id: crypto.randomUUID(), text: 'Buy milk', isDone: false },
    { id: crypto.randomUUID(), text: 'Walk with dog', isDone: false },
    { id: crypto.randomUUID(), text: 'Do homework', isDone: false },
];

const App = () => {
    const [tasks, setTasks] = useState<TaskItem[]>(() => {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            try {
                return JSON.parse(savedTasks);
            } catch (err) {
                console.error(err);
            }
        }
        return initialTasks;
    });

    const [currentTask, setCurrentTask] = useState('');

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const changeCurrentTask = (event: ChangeEvent<HTMLInputElement>) => {
        setCurrentTask(event.target.value);
    };

    const addTask = (event: SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!currentTask.trim()) {
            return;
        }

        const newTask: TaskItem = {
            id: crypto.randomUUID(),
            text: currentTask.trim(),
            isDone: false,
        };

        setTasks(prevState => [...prevState, newTask]);
        setCurrentTask('');
    };

    const toggleTask = (id: string) => {
        setTasks(prevState =>
            prevState.map(task =>
                task.id === id ? { ...task, isDone: !task.isDone } : task
            )
        );
    };

    const deleteTask = (id: string) => {
        setTasks(prevState => prevState.filter(task => task.id !== id));
    };

    return (
        <div className='app'>
            <AddTaskForm
                currentTask={currentTask}
                onChange={changeCurrentTask}
                onAdd={addTask}
            />

            <div className='tasksList'>
                {tasks.map(task => (
                    <Task
                        key={task.id}
                        text={task.text}
                        isDone={task.isDone}
                        onToggle={() => toggleTask(task.id)}
                        onDelete={() => deleteTask(task.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default App;
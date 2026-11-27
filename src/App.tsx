import { type ChangeEvent, type SyntheticEvent, useState } from 'react';
import AddTaskForm from './AddTaskForm/AddTaskForm.tsx';
import Task from './Task/Task.tsx';
import './App.css';

interface TaskItem {
    id: string;
    text: string;
}

const App = () => {
    const [tasks, setTasks] = useState<TaskItem[]>([
        { id: crypto.randomUUID(), text: 'Buy milk' },
        { id: crypto.randomUUID(), text: 'Walk with dog' },
        { id: crypto.randomUUID(), text: 'Do homework' },
    ]);

    const [currentTask, setCurrentTask] = useState('');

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
        };

        setTasks(prevState => [...prevState, newTask]);
        setCurrentTask('');
    };

    const deleteTask = (id: string) => {
        setTasks(prevState => prevState.filter(task => task.id !== id));
    };

    return (
        <div className="app">
            <AddTaskForm
                currentTask={currentTask}
                onChange={changeCurrentTask}
                onAdd={addTask}
            />

            <div className="tasks-list">
                {tasks.map(task => (
                    <Task
                        key={task.id}
                        text={task.text}
                        onDelete={() => deleteTask(task.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default App;
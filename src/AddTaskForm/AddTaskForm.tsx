import { type ChangeEvent, type SyntheticEvent } from 'react';
import './AddTaskForm.css';

interface Props {
    currentTask: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onAdd: (event: SyntheticEvent<HTMLFormElement>) => void;
}

const AddTaskForm = ({ currentTask, onChange, onAdd }: Props) => {
    return (
        <form className="add-task-form" onSubmit={onAdd}>
            <input
                type="text"
                className="add-task-input"
                placeholder="Add new task"
                value={currentTask}
                onChange={onChange}
            />
            <button type="submit" className="add-task-btn">
                Add
            </button>
        </form>
    );
};

export default AddTaskForm;
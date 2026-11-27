import { type ChangeEvent, type SyntheticEvent } from 'react';
import './AddTaskForm.css';

interface Props {
    currentTask: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onAdd: (event: SyntheticEvent<HTMLFormElement>) => void;
}

const AddTaskForm = ({ currentTask, onChange, onAdd }: Props) => {
    return (
        <form className='addTaskForm' onSubmit={onAdd}>
            <input
                type='text'
                className='addTaskInput'
                placeholder='Add new task'
                value={currentTask}
                onChange={onChange}
            />
            <button type='submit' className='addTaskBtn'>
                Add
            </button>
        </form>
    );
};

export default AddTaskForm;
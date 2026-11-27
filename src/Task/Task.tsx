import './Task.css';

interface Props {
    text: string;
    isDone: boolean;
    onToggle: () => void;
    onDelete: () => void;
}

const Task = ({ text, isDone, onToggle, onDelete }: Props) => {
    return (
        <div className={`task ${isDone ? 'taskDone' : ''}`}>
            <label className='taskLabel'>
                <input
                    type='checkbox'
                    className='taskCheckbox'
                    checked={isDone}
                    onChange={onToggle}
                />
                <span className='taskText'>{text}</span>
            </label>
            <button
                type='button'
                className='taskDeleteBtn'
                onClick={onDelete}
            >
                🗑️
            </button>
        </div>
    );
};

export default Task;
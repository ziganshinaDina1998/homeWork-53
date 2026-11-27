import './Task.css';

interface Props {
    text: string;
    onDelete: () => void;
}

const Task = ({ text, onDelete }: Props) => {
    return (
        <div className="task">
            <span className="task-text">{text}</span>
            <button type="button" className="task-delete-btn" onClick={onDelete}>
                🗑️
            </button>
        </div>
    );
};

export default Task;
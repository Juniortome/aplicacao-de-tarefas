import { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { useNavigate } from 'react-router-dom';

const AddTask = () => {
    const [text, setText] = useState('');
    const { addTask } = useContext(TaskContext);
    const navigate = useNavigate();

    const handleSave = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTask(text);
        navigate('/');
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Nova tarefa</h2>
            <form onSubmit={handleSave}>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="O que você vai fazer?"
                    style={{ padding: '8px', marginRight: '10px', width: '250px' }}
                />
                <button
                    type="submit"
                    style={{
                        backgroundColor: '#28a745',
                        color: 'white',
                        padding: '8px 16px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Salvar
                </button>
            </form>
        </div>
    );
};

export default AddTask;
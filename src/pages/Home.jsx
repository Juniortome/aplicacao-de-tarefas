import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Link } from 'react-router-dom';
import { FaTrashAlt } from 'react-icons/fa';

const Home = () => {
    const { tasks, removeTask } = useContext(TaskContext);

    const Adicionar = {
        backgroundColor: '#28a745',
        color: 'white',
        padding: '8px 16px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    };

    const excluir = {
        color: '#dc3545', // Cor vermelha
        fontSize: '20px', // Tamanho do ícone
        cursor: 'pointer',
        background: 'none',
        border: 'none',
        marginLeft: 'auto' // Joga a lixeira para o canto direito
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>Lista de tarefas</h1>
            <Link to="/add">
                <button style={Adicionar}>+ Adicionar Nova</button>
            </Link>

            <ul>
                {tasks.map((task) => (
                    <li key={task.id} style={{ display: 'flex', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee' }}>
                        {}
                        <span>{task.title}</span>
                        {}
                        <button onClick={() => removeTask(task.id)} style={excluir}>
                            <FaTrashAlt />
                        </button>

                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Home;
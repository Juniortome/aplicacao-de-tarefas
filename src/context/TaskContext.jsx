import { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);

    // Busca dados salvos ao iniciar
    useEffect(() => {
        const saved = localStorage.getItem('minhas-tarefas');
        if (saved) setTasks(JSON.parse(saved));
    }, []);

    // Salva no localStorage sempre que 'tasks' mudar
    useEffect(() => {
        localStorage.setItem('minhas-tarefas', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title) => {
        const newTask = { id: Date.now(), title, completed: false };
        setTasks((prev) => [...prev, newTask]);
    };

    const removeTask = (id) => {
        setTasks((prev) => prev.filter(t => t.id !== id));
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, removeTask }}>
            {children}
        </TaskContext.Provider>
    );
};
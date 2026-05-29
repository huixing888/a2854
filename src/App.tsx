import { useState } from 'react';
import { Plus, Trash2, CheckCircle, Circle, ClipboardList } from 'lucide-react';
import { format } from 'date-fns';
import './App.css';

interface Task {
    id: number;
    text: string;
    completed: boolean;
    date: Date;
}

function App() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, text: '整理辦公桌', completed: false, date: new Date() },
        { id: 2, text: '回覆電子郵件', completed: true, date: new Date() },
        { id: 3, text: '準備部署文件', completed: false, date: new Date() },
    ]);
    const [inputValue, setInputValue] = useState('');

    const addTask = () => {
        if (inputValue.trim()) {
            setTasks([...tasks, { id: Date.now(), text: inputValue, completed: false, date: new Date() }]);
            setInputValue('');
        }
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className="retro-container">
            <header className="retro-header">
                <div className="header-badge">OFFICIAL</div>
                <h1>個人任務帳</h1>
                <p className="subtitle">AMERICAN RETRO EDITION • 1960S STYLE</p>
                <div className="date-stamp">{format(new Date(), 'yyyy / MM / dd')}</div>
            </header>

            <main className="retro-paper">
                <div className="notebook-line"></div>
                <div className="task-input-section">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="輸入新任務..."
                        onKeyPress={(e) => e.key === 'Enter' && addTask()}
                    />
                    <button onClick={addTask} className="add-btn">
                        <Plus size={24} />
                    </button>
                </div>

                <ul className="task-list">
                    {tasks.map(task => (
                        <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                            <button className="status-btn" onClick={() => toggleTask(task.id)}>
                                {task.completed ? <CheckCircle className="icon-red" /> : <Circle />}
                            </button>
                            <span className="task-text">{task.text}</span>
                            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                                <Trash2 size={18} />
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="footer-notes">
                    <ClipboardList size={16} /> <span>任務統計: {tasks.filter(t => t.completed).length} / {tasks.length}</span>
                </div>
            </main>

            <footer className="retro-footer">
                <p>© 1965 TASK RECORD CO. | ALL RIGHTS RESERVED</p>
            </footer>
        </div>
    );
}

export default App;

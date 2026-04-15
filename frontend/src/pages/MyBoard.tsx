import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { fetchTasks } from '../utils/api';
import TaskCard from '../components/board/TaskCard';

const MyBoard = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getTasks = async () => {
            try {
                const response = await fetchTasks(user.id);
                setTasks(response.data);
            } catch (error) {
                console.error('Error fetching tasks:', error);
            } finally {
                setLoading(false);
            }
        };

        getTasks();
    }, [user.id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="my-board">
            <h1 className="text-2xl font-bold">My Task Board</h1>
            <div className="task-columns">
                {['To Do', 'In Progress', 'In Review', 'Done'].map((status) => (
                    <div key={status} className="task-column">
                        <h2 className="text-xl">{status}</h2>
                        {tasks
                            .filter(task => task.status === status)
                            .map(task => (
                                <TaskCard key={task.id} task={task} />
                            ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyBoard;
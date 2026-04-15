import React, { useEffect, useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import { fetchTeamOverview } from '../utils/api';

const TeamOverview = () => {
    const [teamData, setTeamData] = useState([]);
    const socket = useSocket();

    useEffect(() => {
        const loadTeamData = async () => {
            const data = await fetchTeamOverview();
            setTeamData(data);
        };

        loadTeamData();

        socket.on('teamUpdate', (updatedData) => {
            setTeamData(updatedData);
        });

        return () => {
            socket.off('teamUpdate');
        };
    }, [socket]);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Team Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {teamData.map((member) => (
                    <div key={member.id} className="border rounded-lg p-4 shadow">
                        <h2 className="text-xl font-semibold">{member.name}</h2>
                        <p>Status: {member.status}</p>
                        <p>Current Task: {member.currentTask}</p>
                        <p>Due Date: {member.dueDate}</p>
                        <p>Completion Rate: {member.completionRate}%</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamOverview;
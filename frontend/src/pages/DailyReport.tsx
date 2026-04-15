import React, { useEffect, useState } from 'react';
import { fetchDailyReports, submitDailyReport } from '../utils/api';

const DailyReport = () => {
    const [report, setReport] = useState({
        workedOnToday: '',
        workingOnTomorrow: '',
        blockers: '',
        mood: '',
    });
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadReports = async () => {
            try {
                const data = await fetchDailyReports();
                setReports(data);
            } catch (err) {
                setError('Failed to load reports');
            } finally {
                setLoading(false);
            }
        };

        loadReports();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setReport((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await submitDailyReport(report);
            setReport({ workedOnToday: '', workingOnTomorrow: '', blockers: '', mood: '' });
            // Optionally, refresh the reports list
            const data = await fetchDailyReports();
            setReports(data);
        } catch (err) {
            setError('Failed to submit report');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h1>Daily Report</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Worked on Today:</label>
                    <input
                        type="text"
                        name="workedOnToday"
                        value={report.workedOnToday}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Working on Tomorrow:</label>
                    <input
                        type="text"
                        name="workingOnTomorrow"
                        value={report.workingOnTomorrow}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Blockers:</label>
                    <input
                        type="text"
                        name="blockers"
                        value={report.blockers}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Mood:</label>
                    <input
                        type="text"
                        name="mood"
                        value={report.mood}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Submit Report</button>
            </form>
            <h2>Previous Reports</h2>
            <ul>
                {reports.map((r, index) => (
                    <li key={index}>
                        <strong>Worked on:</strong> {r.workedOnToday} | <strong>Tomorrow:</strong> {r.workingOnTomorrow} | <strong>Blockers:</strong> {r.blockers} | <strong>Mood:</strong> {r.mood}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DailyReport;
import React, { useEffect, useState } from 'react';
import { fetchAnalyticsData } from '../utils/api';

const Analytics = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getAnalyticsData = async () => {
            try {
                const data = await fetchAnalyticsData();
                setAnalytics(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getAnalyticsData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="analytics-container">
            <h1 className="text-2xl font-bold">Team Performance Analytics</h1>
            <div className="metrics">
                <h2 className="text-xl">Metrics Overview</h2>
                <ul>
                    <li>Total Assigned Tasks: {analytics.totalAssigned}</li>
                    <li>On-Time Completions: {analytics.onTimeCompletions}</li>
                    <li>Late Completions: {analytics.lateCompletions}</li>
                    <li>Open Tasks: {analytics.openTasks}</li>
                    <li>On-Time Rate: {analytics.onTimeRate}%</li>
                    <li>Average Days Early/Late: {analytics.avgDaysEarlyLate}</li>
                    <li>Current Streak: {analytics.currentStreak}</li>
                </ul>
            </div>
            <div className="charts">
                {/* Placeholder for charts */}
                <h2 className="text-xl">Visual Analytics</h2>
                {/* Implement chart components here */}
            </div>
        </div>
    );
};

export default Analytics;
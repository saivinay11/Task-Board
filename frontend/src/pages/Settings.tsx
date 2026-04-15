import React, { useState, useEffect } from 'react';
import { getUserSettings, updateUserSettings } from '../utils/api';

const Settings = () => {
    const [settings, setSettings] = useState({
        displayName: '',
        avatar: '',
        notificationPreferences: {
            emailNotifications: true,
            taskUpdates: true,
            weeklyDigest: true,
        },
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const userSettings = await getUserSettings();
                setSettings(userSettings);
            } catch (err) {
                setError('Failed to load settings');
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setSettings((prev) => ({
                ...prev,
                notificationPreferences: {
                    ...prev.notificationPreferences,
                    [name]: checked,
                },
            }));
        } else {
            setSettings((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateUserSettings(settings);
            alert('Settings updated successfully');
        } catch (err) {
            setError('Failed to update settings');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="settings-container">
            <h1 className="text-2xl font-bold">User Settings</h1>
            <form onSubmit={handleSubmit} className="mt-4">
                <div className="mb-4">
                    <label className="block text-sm font-medium">Display Name</label>
                    <input
                        type="text"
                        name="displayName"
                        value={settings.displayName}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium">Avatar URL</label>
                    <input
                        type="text"
                        name="avatar"
                        value={settings.avatar}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                    />
                </div>
                <h2 className="text-lg font-semibold">Notification Preferences</h2>
                <div className="mb-4">
                    <label className="inline-flex items-center">
                        <input
                            type="checkbox"
                            name="emailNotifications"
                            checked={settings.notificationPreferences.emailNotifications}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Email Notifications
                    </label>
                </div>
                <div className="mb-4">
                    <label className="inline-flex items-center">
                        <input
                            type="checkbox"
                            name="taskUpdates"
                            checked={settings.notificationPreferences.taskUpdates}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Task Updates
                    </label>
                </div>
                <div className="mb-4">
                    <label className="inline-flex items-center">
                        <input
                            type="checkbox"
                            name="weeklyDigest"
                            checked={settings.notificationPreferences.weeklyDigest}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Weekly Digest
                    </label>
                </div>
                <button type="submit" className="mt-4 bg-blue-500 text-white p-2 rounded">
                    Save Settings
                </button>
            </form>
        </div>
    );
};

export default Settings;
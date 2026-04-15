import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, loginUser, registerUser, logoutUser } from '../utils/auth';

const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            const currentUser = await getUser();
            setUser(currentUser);
            setLoading(false);
        };

        fetchUser();
    }, []);

    const login = async (credentials) => {
        const loggedInUser = await loginUser(credentials);
        setUser(loggedInUser);
        navigate('/my-board');
    };

    const register = async (userData) => {
        const newUser = await registerUser(userData);
        setUser(newUser);
        navigate('/my-board');
    };

    const logout = async () => {
        await logoutUser();
        setUser(null);
        navigate('/login');
    };

    return { user, loading, login, register, logout };
};

export default useAuth;
import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            // Mock fetching user profile; normally would do fetch('/api/profile', {headers: ...})
            const isMockAdmin = token.includes('admin');
            setUser({ role: isMockAdmin ? 'admin' : 'user', id: 1, name: isMockAdmin ? 'Admin' : 'User' });
        } else {
            localStorage.removeItem('token');
            setUser(null);
        }
    }, [token]);

    const login = async (email, password, type) => {
        // Mock login simulating the backend
        return new Promise((resolve) => {
            setTimeout(() => {
                if (type === 'admin') {
                    setToken('admin-token-123');
                    resolve({ success: true, token: 'admin-token-123' });
                } else {
                    setToken('user-token-123');
                    resolve({ success: true, token: 'user-token-123' });
                }
            }, 500);
        });
    };

    const logout = () => setToken(null);

    return (
        <AuthContext.Provider value={{ token, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

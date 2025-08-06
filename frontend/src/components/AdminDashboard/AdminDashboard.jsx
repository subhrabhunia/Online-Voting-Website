import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './adminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <p>Welcome, Admin 👋</p>

            <div className="dashboard-actions">
                <Link to="/create-election" className="dashboard-btn">
                    ➕ Create Election
                </Link>

                <Link to="/elections" className="dashboard-btn">
                    🗳️ View All Elections
                </Link>

                <button className="logout-btn" onClick={handleLogout}>
                    🚪 Logout
                </button>
            </div>
        </div>
    );
};

export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [poseRecords, setPoseRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is admin
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/home');
      return;
    }

    // Fetch all users
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No authentication token found');
          return;
        }

        const response = await fetch('http://localhost:5000/api/users', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          if (response.status === 403) {
            navigate('/home');
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setUsers(data);
        setError('');
      } catch (error) {
        console.error('Error fetching users:', error);
        setError('Failed to fetch users. Please try again later.');
      }
    };

    fetchUsers();
  }, [navigate]);

  useEffect(() => {
    // Fetch pose records when a user is selected
    const fetchPoseRecords = async () => {
      if (selectedUser) {
        setLoading(true);
        try {
          const token = localStorage.getItem('token');
          if (!token) {
            setError('No authentication token found');
            return;
          }

          const response = await fetch(`http://localhost:5000/api/poses/records/${selectedUser.email}`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const data = await response.json();
          setPoseRecords(data);
          setError('');
        } catch (error) {
          console.error('Error fetching pose records:', error);
          setError('Failed to fetch pose records. Please try again later.');
        }
        setLoading(false);
      }
    };

    fetchPoseRecords();
  }, [selectedUser]);

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      
      {error && <div className="error-message">{error}</div>}
      
      <div className="users-section">
        <h2>Users</h2>
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          <div className="users-list">
            {users.map(user => (
              <div 
                key={user._id} 
                className={`user-card ${selectedUser?._id === user._id ? 'selected' : ''}`}
                onClick={() => setSelectedUser(user)}
              >
                <p>{user.email}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedUser && (
        <div className="records-section">
          <h2>Pose Records for {selectedUser.email}</h2>
          {loading ? (
            <p>Loading records...</p>
          ) : poseRecords.length === 0 ? (
            <p>No pose records found for this user</p>
          ) : (
            <div className="records-table">
              <table>
                <thead>
                  <tr>
                    <th>Pose Name</th>
                    <th>Date</th>
                    <th>Duration (s)</th>
                    <th>Accuracy</th>
                    <th>Completed</th>
                  </tr>
                </thead>
                <tbody>
                  {poseRecords.map(record => (
                    <tr key={record._id}>
                      <td>{record.poseName}</td>
                      <td>{new Date(record.attemptDate).toLocaleDateString()}</td>
                      <td>{record.duration.toFixed(1)}</td>
                      <td>{(record.accuracy * 100).toFixed(1)}%</td>
                      <td>{record.completed ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Admin; 
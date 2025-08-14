import React, { useEffect, useState } from 'react';
import { getProfile } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (err) {
        setError('Failed to load profile');
        // If unauthorized, redirect to login
        if (err.message && err.message.toLowerCase().includes('token')) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      }
    };
    fetchProfile();
  }, [navigate]);

  if (error) return <div className="text-red-500">{error}</div>;
  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="mb-2"><strong>Username:</strong> {profile.username}</div>
      <div className="mb-2"><strong>Email:</strong> {profile.email}</div>
      <div className="mb-2"><strong>Joined:</strong> {new Date(profile.createdAt).toLocaleDateString()}</div>
    </div>
  );
};

export default Profile; 
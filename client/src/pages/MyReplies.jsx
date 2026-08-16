import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import ComplaintCard from '../components/ComplaintCard';

const MyReplies = () => {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReplies = async () => {
    try {
      const { data } = await api.get('/complaints/my-replies');
      setComplaints(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReplies();
  }, []);

  const handleLike = async (id) => {
    try {
      await api.put(`/complaints/${id}/like`);
      fetchReplies();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDislike = async (id) => {
    try {
      await api.put(`/complaints/${id}/dislike`);
      fetchReplies();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-grow p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-navy mb-6">My Replies</h1>

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading your replies...</div>
        ) : complaints.length === 0 ? (
          <div className="text-center py-10 bg-white rounded shadow-sm border text-gray-500">
            You don't have any replies to your complaints yet.
          </div>
        ) : (
          <div>
            {complaints.map(c => (
              <ComplaintCard 
                key={c._id || c.id} 
                complaint={c} 
                user={user} 
                onLike={handleLike} 
                onDislike={handleDislike}
                showReplyButton={false}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReplies;

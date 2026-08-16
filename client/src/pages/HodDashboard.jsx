import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import ComplaintCard from '../components/ComplaintCard';

const HodDashboard = () => {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      const { data } = await api.get(`/complaints/department/${user.department}`);
      setComplaints(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.department) {
      fetchComplaints();
    }
  }, [user]);

  const handleLike = async (id) => {
    try {
      await api.put(`/complaints/${id}/like`);
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDislike = async (id) => {
    try {
      await api.put(`/complaints/${id}/dislike`);
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReply = async (id, replyData) => {
    try {
      await api.post(`/complaints/${id}/reply`, replyData);
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-grow p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-navy">HOD Dashboard – {user?.department} Department</h1>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading complaints...</div>
        ) : complaints.length === 0 ? (
          <div className="text-center py-10 bg-white rounded shadow-sm border text-gray-500">No complaints for your department.</div>
        ) : (
          <div>
            {complaints.map(c => (
              <ComplaintCard 
                key={c._id || c.id} 
                complaint={c} 
                user={user} 
                onLike={handleLike} 
                onDislike={handleDislike}
                onReply={handleReply}
                showReplyButton={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HodDashboard;

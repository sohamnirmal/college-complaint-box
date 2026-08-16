import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import ComplaintCard from '../components/ComplaintCard';
import ComplaintForm from '../components/ComplaintForm';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchComplaints = async () => {
    try {
      const { data } = await api.get('/complaints');
      setComplaints(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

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

  const handleCreateComplaint = async (complaintData) => {
    try {
      await api.post('/complaints', complaintData);
      setShowForm(false);
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-grow p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-navy">Student Dashboard</h1>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-md shadow transition-colors font-medium"
          >
            Raise Complaint
          </button>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading complaints...</div>
        ) : complaints.length === 0 ? (
          <div className="text-center py-10 bg-white rounded shadow-sm border text-gray-500">No complaints found.</div>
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

        {showForm && (
          <ComplaintForm 
            user={user} 
            onSubmit={handleCreateComplaint} 
            onClose={() => setShowForm(false)} 
          />
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

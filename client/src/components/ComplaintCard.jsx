import React, { useState } from 'react';
import { AiFillLike, AiFillDislike, AiOutlineLock } from 'react-icons/ai';

const ComplaintCard = ({ complaint, user, onLike, onDislike, onReply, showReplyButton }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyMessage, setReplyMessage] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const isAuthor = user?.id === (complaint.studentId?.toString?.() || complaint.studentId);

  const handleReplySubmit = () => {
    if (replyMessage.trim()) {
      onReply(complaint._id, { message: replyMessage, isPublic });
      setShowReplyForm(false);
      setReplyMessage('');
      setIsPublic(true);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md border-t-4 border-navy p-5 mb-4">
      <div className="flex justify-between items-center mb-3">
        <div>
          <span className="font-semibold text-gray-800">
            {complaint.studentName}
          </span>
          <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
            {complaint.targetDepartment}
          </span>
        </div>
        <div className="text-sm text-gray-500">
          {new Date(complaint.createdAt).toLocaleDateString()}
        </div>
      </div>
      
      <p className="text-gray-700 mb-4 whitespace-pre-wrap">{complaint.description}</p>
      
      <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
        <button 
          onClick={() => onLike(complaint._id)}
          className={`flex items-center gap-1 transition-colors ${complaint.hasLiked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
        >
          <AiFillLike size={20} />
          <span>{complaint.likesCount ?? complaint.likes?.length ?? 0}</span>
        </button>
        <button 
          onClick={() => onDislike(complaint._id)}
          className={`flex items-center gap-1 transition-colors ${complaint.hasDisliked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'}`}
        >
          <AiFillDislike size={20} />
          <span>{complaint.dislikesCount ?? complaint.dislikes?.length ?? 0}</span>
        </button>
        
        {showReplyButton && (
          <button 
            onClick={() => setShowReplyForm(!showReplyForm)}
            className="ml-auto bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors"
          >
            Reply
          </button>
        )}
      </div>

      {showReplyForm && (
        <div className="mt-4 p-4 bg-gray-50 rounded-md border border-gray-200">
          <textarea
            className="w-full p-2 border rounded border-gray-300 focus:outline-none focus:border-navy mb-2"
            rows="3"
            placeholder="Type your reply here..."
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
          ></textarea>
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" checked={isPublic} onChange={() => setIsPublic(true)} className="accent-blue-600" />
                <span className="text-sm">Public Reply</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" checked={!isPublic} onChange={() => setIsPublic(false)} className="accent-blue-600" />
                <span className="text-sm">Private Reply</span>
              </label>
            </div>
            <button 
              onClick={handleReplySubmit}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded text-sm transition-colors"
            >
              Send Reply
            </button>
          </div>
        </div>
      )}

      {complaint.replies && complaint.replies.length > 0 && (
        <div className="mt-5 space-y-3 pl-4 border-l-2 border-gray-200">
          {complaint.replies.map((reply, idx) => (
            <div key={reply._id || idx} className={`p-3 rounded bg-gray-50 text-sm ${!reply.isPublic ? 'border border-orange-200 bg-orange-50' : ''}`}>
              <div className="flex justify-between items-center mb-1 text-gray-600">
                <span className="font-semibold text-navy flex items-center gap-1">
                  {reply.hodName} (HOD)
                  {!reply.isPublic && <AiOutlineLock className="text-orange-500" title="Private Reply" />}
                </span>
                <span className="text-xs">{new Date(reply.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-800">{reply.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintCard;

import React from "react";

function ActivityItem({ userImg, username, action, timestamp, comment }) {
  return (
    <div className="flex gap-3">
      <img src={userImg} alt="User" className="w-6 h-6 rounded-full" />
      <div>
        <p className="text-sm text-gray-800">
          <span className="font-semibold">{username}</span> {action}
        </p>
        {comment && <p className="text-sm text-gray-600 mt-1">{comment}</p>}
        <p className="text-xs text-gray-400">{timestamp}</p>
      </div>
      
    </div>
  );
}

export default ActivityItem;

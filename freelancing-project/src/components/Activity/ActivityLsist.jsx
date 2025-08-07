import React from "react";
import ActivityItem from "./ActivityItem";

function ActivityList({ issues }) {
  return (
    <div className="mt-6 px-6">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-base text-neutral-800">Activity</h3>
        <div className="flex items-center gap-3 text-sm">
          <button className="text-neutral-500 hover:underline">Unsubscribe</button>
          <img
            src="/unsub.jpg"
            alt="User"
            className="w-6 h-6 rounded-full"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {issues.map((issue) => (
          <ActivityItem
            key={issue.id}
            userImg="/unsub.jpg"
            username="some.one"
            action={`created a new issue: ${issue.title}`}
            timestamp={issue.createdAt}
            comment={issue.description}
          />
        ))}
      </div>
      
    </div>
  );
}

export default ActivityList;

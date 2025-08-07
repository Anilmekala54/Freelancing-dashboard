import React, { useState, useRef, useEffect } from 'react';
import { SmilePlus, Paperclip, Plus } from 'lucide-react';
import AddIssues from "./Activity/AddIssues";

function ConnectingTools() {
  const [activity, setActivity] = useState(false);
  const [activities, setActivities] = useState([]);
  const [commentText, setCommentText] = useState("");
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setActivity(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="px-10 py-6 bg-neutral-100 min-h-screen">
      <h2 className="font-semibold text-xl mb-4 text-neutral-800">
        Connect your tools (3)
      </h2>

      <div className="w-full h-[500px] bg-white border-2 relative -z-0"></div>

      <div className="flex justify-between px-8 py-6">
        <SmilePlus />
        <Paperclip />
      </div>

      <div className="flex flex-col pt-4 border-b border-neutral-300 mt-2 px-8 pb-10 relative">
        <div
          className="flex items-center gap-2 text-sm text-neutral-700 cursor-pointer"
          onClick={() => setActivity(!activity)}
        >
          <Plus className="w-4 h-4" />
          <p className="font-medium">Add sub-issues</p>
        </div>

        {activity && (
          <div
            ref={popupRef}
            className="absolute top-[160px] left-0 w-full bg-neutral-100 rounded-md shadow-lg border border-gray-200 z-50 px-5 py-5"
          >
            <AddIssues
              onClose={() => setActivity(false)}
              onCreate={(newActivity) =>
                setActivities([{ ...newActivity, type: "sub-issue" }, ...activities])
              }
            />

            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-gray-700 font-medium">Add a comment</p>
                <button
                  className="text-sm bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700"
                  onClick={() => {
                    if (commentText.trim()) {
                      const newComment = {
                        id: Date.now(),
                        text: commentText.trim(),
                        time: "just now",
                        type: "comment"
                      };
                      setActivities([newComment, ...activities]);
                      setCommentText("");
                      setActivity(false);
                    }
                  }}
                >
                  Post
                </button>
              </div>
              <textarea
                placeholder="Leave a comment here"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full h-[50px] border border-gray-400 rounded p-2 text-sm"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 px-6">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-base text-neutral-800">Activity</h3>
          <div className="flex items-center gap-3 text-sm">
            <button className="text-neutral-500 hover:underline">Unsubscribe</button>
            <img
              src="/unsub.jpg"
              alt="User"
              className="w-6 h-6 rounded-full object-cover"
            />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {activities.map((item) => (
            <div key={item.id} className="flex gap-3 items-start text-sm">
              <img
                src="/unsub.jpg"
                className="w-6 h-6 rounded-full object-cover"
                alt="User"
              />
              <div>
                <p>
                  <span className="font-medium">anil.mekala</span>{" "}
                  {item.type === "comment" ? "commented:" : "added a sub-issue:"}
                </p>
                <p className="text-gray-700">{item.text}</p>
                <p className="text-xs text-gray-400">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ConnectingTools;

import React, { useEffect, useRef } from "react";

const NotificationPopup = ({ notifications, onClose }) => {
  const popupRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={popupRef}
      className="absolute right-0 top-14 w-96 max-h-96 overflow-auto bg-white dark:bg-gray-800 shadow-lg border border-gray-300 dark:border-gray-600 rounded-lg z-50 p-4"
    >
      <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
        Notifications
      </h3>
      <ul className="space-y-2">
        {notifications.map((note, i) => (
          <li key={i} className="text-sm text-gray-700 dark:text-gray-300">
            <div className="font-medium">{note.message}</div>
            <div className="text-xs text-gray-500">
              {new Date(note.time).toLocaleString()}
            </div>
            <a
              href={note.actionRoute}
              className="text-blue-500 underline text-xs"
            >
              Go to Page
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationPopup;

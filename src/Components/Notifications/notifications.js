import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifications, markNotificationAsRead } from '../redux/actions/notificationActions';

const NotificationBell = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state) => state.Notification);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkRead = (id) => {
    dispatch(markNotificationAsRead(id));
  };

  return (
    <div className="relative">
      <button className="relative p-2">
        🔔
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 text-xs bg-red-500 text-white rounded-full px-1">
            {unreadCount}
          </span>
        )}
      </button>
      <div className="absolute right-0 mt-2 bg-white shadow w-64 z-50">
        {notifications.slice(0, 5).map((n) => (
          <div
            key={n._id}
            className={`p-2 hover:bg-gray-100 ${n.isRead ? 'text-gray-500' : 'font-semibold'}`}
            onClick={() => handleMarkRead(n._id)}
          >
            <p>{n.title}</p>
            <p className="text-sm">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationBell;

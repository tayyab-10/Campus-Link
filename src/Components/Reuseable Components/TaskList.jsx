import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetUserTasks, updateTaskStatus } from "../../Actions/TaskActions";
import { FiCheckCircle, FiClock, FiTrash2 } from "react-icons/fi";


import { useState } from "react";

const TaskList = ({ title, tasks: initialTasks, onTaskClick }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.User);
  const [tasks, setTasks] = useState(initialTasks);

  const handleStatusChange = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task._id === taskId ? { ...task, status: newStatus } : task
      )
    );
    dispatch(updateTaskStatus(taskId, newStatus));
  };

  const handleTaskClick = (e, task) => {
    // prevent if the click came from dropdown/select
    if (e.target.tagName.toLowerCase() === 'select' || e.target.closest('select')) {
      return;
    }
    onTaskClick(task);
  };
  const renderStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <FiCheckCircle className="text-green-500" />;
      case "in progress":
        return <FiClock className="text-yellow-500" />;
      default:
        return <FiClock className="text-gray-500" />;
    }
  };

  return (
    <div className="w-full bg-gray-100 rounded-lg p-3 sm:p-4 shadow-lg">
      <h4 className="text-lg sm:text-base font-medium mb-2 sm:mb-4 text-gray-400">{title}</h4>
      <ul className="space-y-4 sm:space-y-4">
        {tasks.filter(task => task.status !== "completed").length > 0 ? (
          tasks.filter(task => task.status !== "completed").map((task) => (
            <li
              key={task._id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white p-2 sm:p-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 ease-in-out cursor-pointer"
              onClick={(e) => handleTaskClick(e, task)}
            >
              <div className="flex items-center space-x-2 sm:space-x-4 mb-2 sm:mb-0">
                {renderStatusIcon(task.status)}
                <div>
                  <h5 className="text-sm sm:text-base font-semibold text-gray-800">{task.title}</h5>
                  <p className="text-xs sm:text-sm text-gray-600">{task.description}</p>
                  <div className="mt-1 sm:mt-2">
                    <span
                      className={`${
                        task.status === "completed"
                          ? "text-green-500"
                          : task.status === "in progress"
                          ? "text-yellow-500"
                          : "text-red-500"
                      } text-xs sm:text-sm`}
                    >
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2 sm:space-x-4">
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                  className="bg-gray-200 text-gray-700 border border-gray-300 px-1 sm:px-2 py-1 text-xs sm:text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
                >
                  <option value="pending">Pending</option>
                  <option value="in progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                {task.status === "completed" && (
                  <button
                    className="text-red-500 hover:text-red-700 transition-colors duration-300"
                  >
                    <FiTrash2 className="text-sm sm:text-lg" />
                  </button>
                )}
              </div>
            </li>
          ))
        ) : (
            <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
              <span className="material-icons text-gray-400">event_busy</span>
              <span>No tasks have been assigned to you yet.</span>
            </p>
          )}
      </ul>
    </div>
  );
};

export default TaskList;
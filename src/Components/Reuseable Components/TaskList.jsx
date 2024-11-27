import React from "react";
import { useDispatch } from "react-redux";
import { updateTaskStatus } from "../../Actions/TaskActions";
import { FiCheckCircle, FiClock, FiTrash2 } from "react-icons/fi"; // Importing icons for status representation

const TaskList = ({ title, tasks }) => {
  const dispatch = useDispatch();

  const handleStatusChange = (taskId, newStatus) => {
    console.log("THe status is ",newStatus)
    dispatch(updateTaskStatus(taskId, newStatus)); // Dispatching action for status update
  };

  const handleRemoveTask = (taskId) => {
    // dispatch(removeTaskFromList(taskId)); // Dispatching action to remove task from list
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
    <div className="flex-1 bg-gray-100 rounded-lg p-6 shadow-lg">
      <h4 className="text-lg font-medium mb-4 text-gray-400">{title}</h4>
      <ul className="space-y-4">
        {tasks.userTasks && tasks.userTasks.length > 0 ? (
          tasks.userTasks.map((task) => (
            <li
              key={task._id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 ease-in-out"
            >
              <div className="flex items-center space-x-4">
                {renderStatusIcon(task.status)}
                <div>
                  <h5 className="text-lg font-semibold text-gray-800">{task.title}</h5>
                  <p className="text-sm text-gray-600">{task.description}</p>
                  <div className="mt-2">
                    <span
                      className={`${
                        task.status === "completed"
                          ? "text-green-500"
                          : task.status === "in progress"
                          ? "text-yellow-500"
                          : "text-red-500"
                      }`}
                    >
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </span>
                  </div>

                </div>
              </div>
              <div className="flex items-center space-x-4">
                {/* Status Dropdown */}
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                  className="bg-gray-200 text-gray-700 border border-gray-300 px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pending">Pending</option>
                  <option value="in progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                {/* Remove Task Button */}
                {task.status === "completed" && (
                  <button
                    onClick={() => handleRemoveTask(task._id)}
                    className="text-red-500 hover:text-red-700 transition-colors duration-300"
                  >
                    <FiTrash2 className="text-xl" />
                  </button>
                )}
              </div>
            </li>
          ))
        ) : (
          <li className="text-gray-500">No tasks available.</li>
        )}
      </ul>
    </div>
  );
};

export default TaskList;

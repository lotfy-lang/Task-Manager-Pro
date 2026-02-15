import type { Task } from "../types/task";

interface TaskListProps {
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

function TaskList({ tasks, onDelete, onEdit }: TaskListProps) {
  if (!tasks || tasks.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No tasks yet... Add your first task 🚀
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task: Task) => {
        const taskId = task.id || task.id;

        if (!taskId) return null;

        return (
          <div
            key={taskId}
            className="border rounded-xl p-5 shadow-sm bg-gray-50 hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-indigo-600">
              {task.title}
            </h3>

            <p className="text-gray-700 mt-1">
              {task.description}
            </p>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => onEdit(task)}
                className="px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(taskId)}
                className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TaskList;

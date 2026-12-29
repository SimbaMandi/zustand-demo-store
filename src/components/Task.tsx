import { Link, useNavigate, useParams } from "react-router";
import { useTaskStore } from "../store/taskStore";

const Task = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = useTaskStore((state) =>
    state.tasks.find((t) => t.id === Number(id))
  );
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const handleDelete = () => {
    deleteTask(Number(id));
    navigate("/");
  };

  return (
    <main className="flex-1">
      {task ? (
        <>
          <Link to="/" className="text-sm text-gray-400 hover:underline">
            ← Back to tasks
          </Link>
          <h2 className="mb-1 mt-4 text-xl font-semibold">{task.name}</h2>
          <p className="mb-6 text-sm text-gray-400">Task #{task.id}</p>
          <button
            onClick={handleDelete}
            className="rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
          >
            Delete
          </button>
        </>
      ) : (
        <>
          <p className="mb-4 text-gray-400">Task not found.</p>
          <Link to="/" className="text-sm hover:underline">
            ← Back to tasks
          </Link>
        </>
      )}
    </main>
  );
};

export default Task;
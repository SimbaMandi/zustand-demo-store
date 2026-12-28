import { Link } from "react-router";

const TaskList = () => {
  const tasks = [
    { id: 1, name: "Write project brief" },
    { id: 2, name: "Review pull request" },
    { id: 3, name: "Send invoice" },
  ];

  return (
    <section className="mt-12 max-w-md">
      <h2 className="mb-4 text-xl font-semibold">Your Tasks</h2>
      <ul className="divide-y">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between py-3">
            <span>{task.name}</span>
            <div className="flex gap-2 text-sm">
              <Link to={`/tasks/${task.id}`}
                className="rounded-md border border-gray-300 px-3 py-1 hover:bg-gray-100"
              >
                View
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TaskList;
import Greeting from "./Greeting";
import TaskList from "./TaskList";

const Tasks = () => {
  return (
    <main className="flex-1">
      <Greeting />
      <TaskList />
    </main>
  );
}

export default Tasks;
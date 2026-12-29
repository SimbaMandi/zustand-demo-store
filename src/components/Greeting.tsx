import { useUserStore } from "../store/useUserStore";

const Greeting = () => {
  const { user } = useUserStore();

  return (
    <section>
      <h1>Hello, {user?.name}</h1>
      <p>You currently have 3 tasks.</p>
    </section>
  );
}

export default Greeting;
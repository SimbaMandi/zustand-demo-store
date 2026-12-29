import { useUserStore } from "../store/useUserStore";

const SignedInAs = () => {
  const { user } = useUserStore();

  return <p>Signed in as {user?.email}</p>;
}

export default SignedInAs;
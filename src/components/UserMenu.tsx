import { useNavigate } from "react-router";

const UserMenu = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/login");
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span>Simba</span>
      <button
        onClick={handleClick}
        className="rounded-md bg-indigo-500 px-3 py-1 text-white hover:bg-indigo-600"
      >
        Log out
      </button>
    </div>
  );
};

export default UserMenu;
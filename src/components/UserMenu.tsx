import { useNavigate } from "react-router";
import { useUserStore } from "../store/useUserStore";

const UserMenu = () => {
  const navigate = useNavigate();
  const { user, logout } = useUserStore();

  const handleClick = () => {
    logout();
    navigate("/login");
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span>{user?.name}</span>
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
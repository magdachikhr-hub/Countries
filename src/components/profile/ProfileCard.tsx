import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function ProfileCard() {
  const { user, loading, logout } = useContext(AuthContext);
  console.log(user);

  if (loading) return <p>loading...</p>;

  const navigate = useNavigate();

  async function logouttomain() {
    await logout();
    await navigate("/");
  }
  return (
    <>
      <div>
        <span>{user?.name}</span>
        <span>{user?.email}</span>
        <span>{user?.gender}</span>
      </div>
      <div>
        <button
          onClick={() => logouttomain()}
          className="font-bold bg-[red] text-white"
        >
          log out
        </button>
      </div>
    </>
  );
}

export default ProfileCard;

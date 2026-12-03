import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function ProfileCard() {
  const { user, loading, logout } = useContext(AuthContext);
  console.log(user);

  if (loading) return <p>loading...</p>;

  return (
    <>
      <div>
        <span>{user?.name}</span>
        <span>{user?.email}</span>
        <span>{user?.gender}</span>
      </div>
      <div>
        <button
          onClick={() => logout()}
          className="font-bold bg-[red] text-white"
        >
          log out
        </button>
      </div>
    </>
  );
}

export default ProfileCard;

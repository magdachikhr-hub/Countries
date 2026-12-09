import { useState } from "react";
import { useGetUsers } from "../../hooks/useGetUsers";
import useDebounce from "../../hooks/useDebounce";

function AdminUsers() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search);
  const { users, totalPages, loading, error } = useGetUsers(page, debounced);

  console.log(users);

  return (
    <>
      <section>
        <input
          type="search"
          value={search}
          className="border"
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
            console.log(debounced);
          }}
          placeholder="Search by name or email"
        />

        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}

        <table>
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <img
                    src={u.avatar_url ?? "/placeholder.jpg"}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover "
                  />
                </td>
                <td>{u.name}</td>
                <td className="px-6">{u.email}</td>
                <td>{u.role}</td>
                <td>{/* წაშლის ღილაკი */}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          {page + 1} / {totalPages}
        </span>
        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </section>
    </>
  );
}

export default AdminUsers;

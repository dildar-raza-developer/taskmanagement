
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";



const API_URL = "http://localhost:3000/users";

function AllUser() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // FETCH ALL USERS
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // SEARCH USERS
  const filteredUsers = users.filter((user) =>
    user.name?.toLowerCase().includes(search.toLowerCase()) ||
    user.email?.toLowerCase().includes(search.toLowerCase())
  );

  // DELETE USER
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      alert("User deleted successfully!");

      fetchUsers();

    } catch (error) {
      alert("Server connection failed");
    }
  };

  // EDIT USER
  const handleEdit = (user) => {
    navigate(`/update/${user._id}`);
  };

  return (
    <div className="all-users-page">

      <div className="users-header">
        <div>
          <span className="page-tag">USER MANAGEMENT</span>
          <h1>All Users</h1>
          <p>Manage and view all your registered users.</p>
        </div>

     
      </div>

      <div className="users-stats">

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔍</div>
          <div>
            <p>Search Results</p>
            <h2>{filteredUsers.length}</h2>
          </div>
        </div>

      </div>

      <div className="users-content">

        <div className="users-toolbar">
          <div>
            <h2>Registered Users</h2>
            <p>All users from your database</p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchUsers}
          >
            ↻ Refresh
          </button>
        </div>

        <div className="search-box">
          <span>🔎</span>

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="loading-message">
            Loading users...
          </div>
        ) : error ? (
          <div className="empty-message">
            {error}
            <button onClick={fetchUsers}>
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="empty-message">
            <div>👤</div>
            <h3>No Users Found</h3>
            <p>No registered users match your search.</p>
          </div>
        ) : (

          <div className="users-grid">

            {filteredUsers.map((user, index) => (

              <div className="user-card" key={user._id}>

                <div className="user-card-top">

                  <div className="user-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <span className="user-number">
                    #{index + 1}
                  </span>

                </div>

                <h3>{user.name}</h3>

                <p className="user-email">
                  {user.email}
                </p>

                <div className="user-age">
                  <span>Age</span>
                  <strong>{user.age ?? "N/A"}</strong>
                </div>

                <div className="user-actions">

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(user)}
                  >
                    ✏ Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user._id)}
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default AllUser;

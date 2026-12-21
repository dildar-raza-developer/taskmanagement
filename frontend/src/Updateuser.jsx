
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./App.css";

const API_URL = "http://localhost:3000/users";

function UpdateUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  // GET OLD USER DATA USING ID
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "User not found");
        }

        setForm({
          name: data.name || "",
          email: data.email || "",
          age: data.age ?? ""
        });

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE USER IN MONGODB
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          age: Number(form.age)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert("User updated successfully!");
      navigate("/users");

    } catch (err) {
      alert(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <div className="register-page">Loading user details...</div>;
  }

  if (error) {
    return (
      <div className="register-page">
        <div className="register-card">
          <h2>User Not Found</h2>
          <p>{error}</p>
          <button
            className="register-btn"
            onClick={() => navigate("/users")}
          >
            Back to All Users
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-icon">✏️</div>

        <h1>Update User</h1>

        <p className="subtitle">
          Change your user information below
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={form.age}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <button
            type="submit"
            className="register-btn"
            disabled={updating}
          >
            {updating ? "Updating..." : "Update User →"}
          </button>

          <button
            type="button"
            className="register-btn"
            onClick={() => navigate("/users")}
            style={{ marginTop: "10px", background: "#64748b" }}
          >
            Cancel
          </button>

        </form>

        <p className="footer-text">
          User ID: {id}
        </p>

      </div>
    </div>
  );
}

export default UpdateUser;

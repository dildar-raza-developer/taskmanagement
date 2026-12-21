
import { useNavigate } from "react-router-dom";
;

function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "➕",
      title: "Create Users",
      description:
        "Register new users with name, email and age. All records are saved directly in MongoDB."
    },
    {
      icon: "👥",
      title: "Read Users",
      description:
        "Fetch and display all registered users from the MongoDB database using REST API."
    },
    {
      icon: "✏️",
      title: "Update Users",
      description:
        "Edit existing user information. Previous details automatically appear in the update form."
    },
    {
      icon: "🗑️",
      title: "Delete Users",
      description:
        "Remove unwanted user records from the database with a delete confirmation."
    },
    {
      icon: "🔍",
      title: "Search & Filter",
      description:
        "Quickly search registered users by their name or email address."
    },
    {
      icon: "⚡",
      title: "REST API",
      description:
        "React frontend communicates with Node.js and Express APIs to perform CRUD operations."
    }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-tag">
            FULL STACK DEVELOPMENT PROJECT
          </span>

          <h1>
            User Management
            <span> System</span>
          </h1>

          <p>
            A modern User CRUD Application built with React,
            Node.js, Express and MongoDB. Manage user records
            easily with Create, Read, Update and Delete operations.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/users")}
            >
              Explore Users →
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/register")}
            >
              + Add New User
            </button>

          </div>

        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-icon">👨‍💻</div>
            <h2>CRUD Operations</h2>
            <p>Manage Your Users Easily</p>

            <div className="visual-item">
              <span>✓ Create User</span>
              <span className="status">Active</span>
            </div>

            <div className="visual-item">
              <span>✓ Read Users</span>
              <span className="status">Active</span>
            </div>

            <div className="visual-item">
              <span>✓ Update User</span>
              <span className="status">Active</span>
            </div>

            <div className="visual-item">
              <span>✓ Delete User</span>
              <span className="status">Active</span>
            </div>
          </div>
        </div>

      </section>

      {/* ABOUT PROJECT */}
      <section className="about-section">

        <span className="section-tag">ABOUT PROJECT</span>

        <h2>
          What is <span>UserHub?</span>
        </h2>

        <p>
          UserHub is a full-stack User Management System designed
          to perform complete CRUD operations. It allows users
          to register, view, update, delete and search user records.
          The React frontend connects with a Node.js and Express
          backend, while MongoDB stores all user information.
        </p>

      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="section-heading">
          <span className="section-tag">CORE FEATURES</span>
          <h2>What Can This System Do?</h2>
          <p>
            Everything you need to manage user records in one place.
          </p>
        </div>

        <div className="features-grid">

          {features.map((feature, index) => (

            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* TECHNOLOGY SECTION */}
      <section className="technology-section">

        <span className="section-tag">TECHNOLOGY STACK</span>

        <h2>Built With Modern Technologies</h2>

        <div className="tech-list">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>Mongoose</span>
          <span>REST API</span>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <h3>UserHub</h3>
        <p>
          User Management System | Full Stack CRUD Project
        </p>
        <p>Developed by Dildar Raza</p>
      </footer>

    </div>
  );
}

export default Home;

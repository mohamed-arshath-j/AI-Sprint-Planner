import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);

  const [backendStatus, setBackendStatus] = useState("Not Connected");

  // Project details
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");

  // AI response
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Saved projects
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);

  // Fetch saved projects
  const fetchProjects = async () => {
    setProjectsLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/projects"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data = await response.json();
      setProjects(data);

    } catch (err) {
      console.error(err);
    } finally {
      setProjectsLoading(false);
    }
  };

  // Load projects when page opens
  useEffect(() => {
    fetchProjects();
  }, []);

  // Delete Project
  const deleteProject = async (projectId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/projects/${projectId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete project");
      }

      alert("Project deleted successfully!");

      await fetchProjects();

    } catch (error) {
      console.error(error);
      alert("Error deleting project");
    }
  };

  // Edit Project
  const editProject = async (project) => {
    const projectName = prompt(
      "Enter Project Name:",
      project.project_name
    );

    if (projectName === null) return;

    const description = prompt(
      "Enter Description:",
      project.description
    );

    if (description === null) return;

    const techStack = prompt(
      "Enter Tech Stack:",
      project.tech_stack
    );

    if (techStack === null) return;

    if (
      !projectName.trim() ||
      !description.trim() ||
      !techStack.trim()
    ) {
      alert("All fields are required!");
      return;
    }

    try {
      const params = new URLSearchParams({
        project_name: projectName,
        description: description,
        tech_stack: techStack
      });

      const response = await fetch(
        `http://127.0.0.1:8000/projects/${project.id}?${params}`,
        {
          method: "PUT"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update project");
      }

      alert("Project updated successfully!");

      await fetchProjects();

    } catch (error) {
      console.error(error);
      alert("Error updating project");
    }
  };

  // Check backend connection
  const checkBackend = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/health"
      );

      const data = await response.json();

      setBackendStatus(data.status);

    } catch (error) {
      setBackendStatus("Connection Failed");
    }
  };

  // Generate AI Project Plan
  const generatePlan = async (e) => {
    e.preventDefault();

    setLoading(true);
    setPlan("");
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-plan",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            project_name: projectName,
            description: description,
            tech_stack: techStack,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to generate plan");
      }

      setPlan(data.plan);

      // Refresh saved projects
      await fetchProjects();

      // Clear form
      setProjectName("");
      setDescription("");
      setTechStack("");

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      <aside className="sidebar">

        <h2>AI Planner</h2>

        <nav>
          <p>Dashboard</p>
          <p>My Projects</p>
          <p>Tasks</p>
          <p>Sprint Planner</p>
          <p>Settings</p>
        </nav>

      </aside>

      <main className="main">

        <header>
          <h1>AI Sprint Planner</h1>
          <p>Welcome! Plan your projects with AI.</p>
        </header>

        {/* Backend Connection */}

        <div>
          <button onClick={checkBackend}>
            Check Backend Connection
          </button>

          <h3>Backend Status: {backendStatus}</h3>
        </div>

        {/* Hero Section */}

        <section className="hero">

          <h2>Plan Smarter. Build Faster.</h2>

          <p>
            Let AI organize your software development projects
            into manageable tasks and sprints.
          </p>

          <button onClick={() => setShowForm(!showForm)}>
            Generate Project Plan
          </button>

        </section>

        {/* Project Form */}

        {showForm && (

          <section className="project-form">

            <h2>Create New Project</h2>

            <form onSubmit={generatePlan}>

              <input
                type="text"
                placeholder="Enter Project Name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                required
              />

              <textarea
                placeholder="Describe your project..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <select
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                required
              >

                <option value="">Select Technology</option>

                <option value="React + Python">
                  React + Python
                </option>

                <option value="MERN Stack">
                  MERN Stack
                </option>

                <option value="Django + React">
                  Django + React
                </option>

              </select>

              <button type="submit" disabled={loading}>
                {loading ? "Generating..." : "Generate AI Plan"}
              </button>

            </form>

          </section>

        )}

        {/* Loading Message */}

        {loading && (
          <h3>AI is creating your project plan. Please wait...</h3>
        )}

        {/* Error Message */}

        {error && (
          <section className="project-form">
            <h3>Something went wrong!</h3>
            <p>{error}</p>
          </section>
        )}

        {/* Generated AI Plan */}

        {plan && (

          <section className="project-form">

            <h2>Generated Project Plan 🚀</h2>

            <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.7" }}>
              {plan}
            </div>

          </section>

        )}

        {/* Dashboard Cards */}

        <section className="cards">

          <div className="card">
            <h3>Total Projects</h3>
            <h1>{projects.length}</h1>
          </div>

          <div className="card">
            <h3>Total Tasks</h3>
            <h1>0</h1>
          </div>

          <div className="card">
            <h3>Active Sprints</h3>
            <h1>0</h1>
          </div>

        </section>

        {/* Saved Projects */}

        <section className="project-form">

          <h2>My Saved Projects 📁</h2>

          {projectsLoading && (
            <p>Loading projects...</p>
          )}

          {!projectsLoading && projects.length === 0 && (
            <p>No projects found. Create your first project!</p>
          )}

          <div className="saved-projects">

            {projects.map((project) => (

              <div className="card" key={project.id}>

                <h3>{project.project_name}</h3>

                <p>{project.description}</p>

                <p>
                  <strong>Tech Stack:</strong> {project.tech_stack}
                </p>

                {/* Edit Button */}

                <button onClick={() => editProject(project)}>
                  ✏️ Edit
                </button>

                {/* Delete Button */}

                <button onClick={() => deleteProject(project.id)}>
                  🗑️ Delete
                </button>

                {/* Generated Plan */}

                <details>
                  <summary>View Generated Plan</summary>

                  <div style={{
                    whiteSpace: "pre-wrap",
                    lineHeight: "1.7",
                    marginTop: "15px"
                  }}>
                    {project.generated_plan}
                  </div>

                </details>

              </div>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
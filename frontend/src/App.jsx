import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [habits, setHabits] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("DAILY");
  const [activeTab, setActiveTab] = useState("DAILY");

  useEffect(() => {
    api
      .get("/habits")
      .then((res) => setHabits(res.data))
      .catch((err) => console.error("GET error:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/habits", { title, description, frequency });
      setHabits([...habits, res.data]);
      setTitle("");
      setDescription("");
      setFrequency("DAILY");
    } catch (err) {
      console.error("POST error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/habits/${id}`);
      setHabits(habits.filter((h) => h.id !== id));
    } catch (err) {
      console.error("DELETE error:", err);
    }
  };

  const dailyHabits = habits.filter((h) => h.frequency === "DAILY");
  const weeklyHabits = habits.filter((h) => h.frequency === "WEEKLY");

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Habita</h1>
        <p>Habit Tracker</p>
      </header>

      <section style={styles.formSection}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            placeholder="Habit Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select
            style={styles.select}
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="DAILY">Daily</option>
            <option value="WEEKLY">Weekly</option>
          </select>
          <button style={styles.addButton} type="submit">
            + Add Habit
          </button>
        </form>
      </section>

      {/* Tabs for Daily / Weekly */}
      <section style={styles.tabs}>
        <div
          style={{ ...styles.tab, ...(activeTab === "DAILY" ? styles.activeTab : {}) }}
          onClick={() => setActiveTab("DAILY")}
        >
          Daily Habits
        </div>
        <div
          style={{ ...styles.tab, ...(activeTab === "WEEKLY" ? styles.activeTab : {}) }}
          onClick={() => setActiveTab("WEEKLY")}
        >
          Weekly Habits
        </div>
      </section>

      <section style={styles.listSection}>
        {activeTab === "DAILY" && (
          <HabitList
            title="Daily Habits"
            habits={dailyHabits}
            onDelete={handleDelete}
          />
        )}
        {activeTab === "WEEKLY" && (
          <HabitList
            title="Weekly Habits"
            habits={weeklyHabits}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}

function HabitList({ title, habits, onDelete }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.cardTitle}>{title}</h2>
      {habits.length === 0 ? (
        <p style={styles.noHabits}>No habits yet</p>
      ) : (
        <ul style={styles.list}>
          {habits.map((habit) => (
            <li key={habit.id} style={styles.listItem}>
              <div>
                <strong>{habit.title}</strong>
                <p style={styles.description}>{habit.description}</p>
              </div>
              <button style={styles.deleteButton} onClick={() => onDelete(habit.id)}>
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    background: "#f9f9f9",
    padding: "2rem",
    width: "100vw",
    minHeight: "100vh",
    margin: "0",
    color: "#333",
    boxSizing: "border-box",
  },
  header: {
    textAlign: "center",
    marginBottom: "2rem",
    color: "#222",
  },
  headerTitle: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#000",
  },
  formSection: {
    background: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "2rem",
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    alignItems: "center",
  },
  form: {
    display: "flex",
    gap: "1rem",
    flex: "1",
    flexWrap: "wrap",
  },
  input: {
    padding: "0.8rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "8px",
    flex: "1 1 250px",
    outline: "none",
  },
 select: {
  padding: "0.8rem",
  borderRadius: "12px",
  border: "1px solid #ccc",
  background: "#fff",
  flex: "1 1 150px",
  outline: "none",
  fontSize: "1rem",
  cursor: "pointer",
  transition: "all 0.2s ease",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
},

  addButton: {
    padding: "0.8rem 1.2rem",
    background: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    flex: "1 1 120px",
    alignSelf: "center",
    fontWeight: "bold",
    transition: "background 0.2s ease",
  },
  tabs: {
    display: "flex",
    gap: "1rem",
    marginBottom: "1rem",
    cursor: "pointer",
  },
  tab: {
    padding: "0.7rem 1.2rem",
    borderRadius: "8px",
    background: "#fff",
    border: "1px solid #ccc",
    fontWeight: "bold",
    transition: "background 0.2s ease",
  },
  activeTab: {
    background: "#000",
    color: "#fff",
    border: "none",
  },
  listSection: {
    width: "100%",
  },
  card: {
    background: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    borderBottom: "2px solid #000",
    paddingBottom: "0.5rem",
    marginBottom: "0.5rem",
    fontSize: "1.3rem",
    fontWeight: "bold",
    color: "#000",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 0",
    borderBottom: "1px solid #eee",
  },
  description: {
    fontSize: "0.95rem",
    color: "#555",
    marginTop: "0.2rem",
  },
  deleteButton: {
    background: "transparent",
    border: "none",
    color: "#ff3b30",
    cursor: "pointer",
    fontSize: "1.2rem",
    transition: "color 0.2s ease",
  },
  noHabits: {
    fontStyle: "italic",
    color: "#999",
  },
  selectHover: {
  borderColor: "#000",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
},
selectFocus: {
  borderColor: "#000",
  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
},

};

export default App;

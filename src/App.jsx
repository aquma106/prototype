import { useState } from "react";
import queriesData from "./data/queries.json";

function App() {
  // Simulate logged-in user
  const loggedInUser = { name: "Hemraj Thapa", email: "hemraj@abvgiet.ac.in" };
  const userCollege = loggedInUser.email.split("@")[1]; // extract domain

  const [queries, setQueries] = useState(
    queriesData.filter((q) => q.college === userCollege)
  );
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const toggleSolved = (id) => {
    setQueries(
      queries.map((q) => (q.id === id ? { ...q, solved: !q.solved } : q))
    );
  };

  const addQuery = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    const newQuery = {
      id: queries.length + 1,
      title: newTitle,
      description: newDescription,
      author: loggedInUser.name,
      college: userCollege,
      answers: [],
      solved: false,
    };

    setQueries([newQuery, ...queries]);
    setNewTitle("");
    setNewDescription("");
  };

  const addAnswer = (queryId, answerText) => {
    if (!answerText.trim()) return;

    setQueries(
      queries.map((q) =>
        q.id === queryId
          ? {
              ...q,
              answers: [
                ...q.answers,
                {
                  id: q.answers.length + 1,
                  author: loggedInUser.name,
                  text: answerText,
                },
              ],
            }
          : q
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>🎓 Student Campus Assistant</h1>
      <p>
        Welcome, {loggedInUser.name} ({userCollege})
      </p>

      {/* Form to add new problem */}
      <form
        onSubmit={addQuery}
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          background: "#f9f9f9",
        }}
      >
        <h3>➕ Post a New Problem</h3>
        <input
          type="text"
          placeholder="Enter problem title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Describe your problem..."
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button
          type="submit"
          style={{
            background: "#007bff",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Post Problem
        </button>
      </form>

      {/* Display queries */}
      {queries.map((q) => (
        <div
          key={q.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "15px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{q.title}</h3>
          <p>{q.description}</p>
          <p>
            <b>Posted by:</b> {q.author}
          </p>

          <div>
            <b>Answers:</b>
            <ul>
              {q.answers.map((a) => (
                <li key={a.id}>
                  <b>{a.author}:</b> {a.text}
                </li>
              ))}
              {q.answers.length === 0 && <li>No answers yet</li>}
            </ul>
          </div>

          {/* Answer form */}
          <AnswerForm queryId={q.id} addAnswer={addAnswer} />

          <button
            onClick={() => toggleSolved(q.id)}
            style={{
              background: q.solved ? "green" : "orange",
              color: "white",
              padding: "6px 12px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            {q.solved ? "Solved ✔" : "Mark as Solved"}
          </button>
        </div>
      ))}
    </div>
  );
}

// 🔹 Separate component for Answer form
function AnswerForm({ queryId, addAnswer }) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addAnswer(queryId, answer);
    setAnswer("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
      <input
        type="text"
        placeholder="Write your answer..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        style={{ width: "70%", padding: "6px", marginRight: "8px" }}
      />
      <button
        type="submit"
        style={{
          background: "#28a745",
          color: "white",
          padding: "6px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Reply
      </button>
    </form>
  );
}

export default App;

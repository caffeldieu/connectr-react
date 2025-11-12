import React from "react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import "./ScrollStack.css";

function App() {
  const announcements = [
    { text: "Midterm study session tonight!", date: "1h ago" },
    { text: "Lost & Found: Water bottle in Room 203", date: "3h ago" },
    { text: "Campus event Friday 7PM", date: "1d ago" },
  ];

  return (
    <div style={{ background: "#0A0A0B", minHeight: "100vh", color: "white" }}>
      <h2 style={{ textAlign: "center", padding: "2rem", color: "#C1FF72" }}>
        Campus Blackboard
      </h2>

      <ScrollStack>
        {announcements.map((a, i) => (
          <ScrollStackItem key={i}>
            <div
              style={{
                background: "#101114",
                padding: "2rem",
                borderRadius: "20px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
              }}
            >
              <p>{a.text}</p>
              <small style={{ color: "#aaa" }}>{a.date}</small>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </div>
  );
}

export default App;

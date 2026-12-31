import "./App.css";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Home from "./pages/Home";
import Matches from "./pages/Matches";
import Profile from "./pages/Profile";
import Requests from "./pages/Requests";

import { students } from "./data/students";

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const handleRequest = (student) => {
    const existingRequests =
      JSON.parse(localStorage.getItem("sentRequests")) || [];

    const alreadySent = existingRequests.some(
      (request) => request.studentId === student.id
    );

    if (alreadySent) {
      setToast("Request already sent!");

      setTimeout(() => {
        setToast("");
      }, 2500);

      return;
    }

    const newRequest = {
      id: Date.now(),
      studentId: student.id,
      studentName: student.name,
    };

    localStorage.setItem(
      "sentRequests",
      JSON.stringify([...existingRequests, newRequest])
    );

    setToast(`Swap request sent to ${student.name}!`);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return (
          <Home
            students={students}
            onRequest={handleRequest}
            setActivePage={setActivePage}
          />
        );

      case "Find Matches":
        return (
          <Matches
            students={students}
            search={search}
            onRequest={handleRequest}
          />
        );

      case "My Profile":
        return <Profile />;

      case "Requests":
        return <Requests />;

      case "Messages":
        return (
          <div className="page-content">
            <div className="page-title">
              <p className="hero-label">MESSAGES</p>

              <h1>Your Messages</h1>

              <p>
                Chat with your skill swap connections.
              </p>
            </div>

            <div className="coming-soon">
              💬 Messaging will be available after a successful match.
            </div>
          </div>
        );

      case "Ratings & Reviews":
        return (
          <div className="page-content">
            <div className="page-title">
              <p className="hero-label">REVIEWS</p>

              <h1>Ratings & Reviews</h1>

              <p>
                See what students say about skill exchanges.
              </p>
            </div>

            <div className="review-card">
              ⭐⭐⭐⭐⭐

              <h3>
                Great skill exchange experience!
              </h3>

              <p>
                "Very helpful and easy to connect with other students."
              </p>
            </div>
          </div>
        );

      case "Settings":
        return (
          <div className="page-content">
            <div className="page-title">
              <p className="hero-label">SETTINGS</p>

              <h1>Settings</h1>

              <p>
                Manage your SkillSwap preferences.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="main-area">

        <Topbar
          search={search}
          setSearch={setSearch}
        />

        {renderPage()}

      </div>

      {toast && (
        <div className="toast">
          ✓ {toast}
        </div>
      )}

    </div>
  );
}

export default App;
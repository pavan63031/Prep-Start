import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

import LandingPage from "./pages/LandingPage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Practice from "./pages/Practice";
import ResumeManager from "./pages/ResumeManager";
import ChallengeSelection from "./pages/ChallengeSelection";
import InterviewDetails from "./pages/InterviewDetails";
import TestInterface from "./pages/TestInterface";
import TestResult from "./pages/TestResult";
import AddInterview from "./pages/AddInterview";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

export default function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <>
     <Toaster position="top-center" reverseOrder={false} />
    <Router>
      
      {user ? (
        <>
         
          <Navbar toggleSidebar={toggleSidebar} user={user} onLogout={handleLogout} />
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

          <div className={`pt-16 transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-16"}`}>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/practice" element={<Practice />} />
              <Route path="/resumeManager" element={<ResumeManager />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
              <Route path="/challengeSelection/:id" element={<ChallengeSelection />} />
              <Route path="/interviewDetails" element={<InterviewDetails />} />
               <Route path="/testInterface" element={<TestInterface />} />
              <Route path="/testResult" element={<TestResult />} />
              <Route path="/addInterview" element={<AddInterview />} />
              <Route path="/profile" element={<Profile />}/>
            </Routes>
          </div>
        </>
      ) : (
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </Router>
    </>
  );
}

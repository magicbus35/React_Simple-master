import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import LoginPage from "./routes/LoginPage";
import HomePage from "./routes/HomePage";
import RegisterUser from "./routes/RegisterUser";
import ProfilePage  from "./routes/ProfilePage";
import ProtectedRoute from "./components/ProtectedRoute";
import ExperienceDetailPage from "./routes/ExperienceDetailPage";
import { useAppContext } from "./state/AppContext";


function App() {
  const { state } = useAppContext();

  return (
    <Router>
      <Header />
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            state.user ? <Navigate to="/home" /> : <Navigate to="/login" />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterUser />} />

        {/* 보호된 라우트 그룹 */}
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/experience/:id" element={<ExperienceDetailPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppContext } from "../state/AppContext";

// 로그인된 유저가 있으면 Outlet(자식 라우트) 렌더링
// 없으면 /login 으로 강제 이동
export default function ProtectedRoute() {
  const { state } = useAppContext();
  
  return state.user ? <Outlet /> : <Navigate to="/login" />;
}
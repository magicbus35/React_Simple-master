import React, { useState } from "react";
import { useAppContext } from "../state/AppContext";

export default function ExperienceForm() {
  const { dispatch } = useAppContext();
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [period, setPeriod] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExp = {
      id: Date.now(),
      role,
      company,
      period,
    };
    dispatch({ type: "ADD_EXPERIENCE", payload: newExp });
    setRole("");
    setCompany("");
    setPeriod("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="역할 (예: 프론트엔드 개발자)"
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="회사 (예: 네이버, 카카오)"
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        value={period}
        onChange={(e) => setPeriod(e.target.value)}
        placeholder="기간 (예: 2022-2024)"
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700 transition"
      >
        추가
      </button>
    </form>
  );
}

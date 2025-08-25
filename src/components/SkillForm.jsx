import React, { useState } from "react";
import { useAppContext } from "../state/AppContext";

export default function SkillForm() {
  const { dispatch } = useAppContext();
  const [skill, setSkill] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!skill.trim()) return;
    const newSkill = { id: Date.now(), name: skill };
    dispatch({ type: "ADD_SKILL", payload: newSkill });
    setSkill("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
        placeholder="스킬 입력 (예: React, Node.js)"
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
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

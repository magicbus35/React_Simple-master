import React, { useState } from "react";
import { useAppContext } from "../state/AppContext";

const ExperienceList = () => {
  const { state, dispatch } = useAppContext();
  const [editingId, setEditingId] = useState(null);
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [period, setPeriod] = useState("");

  const startEdit = (exp) => {
    setEditingId(exp.id);
    setRole(exp.role);
    setCompany(exp.company);
    setPeriod(exp.period);
  };

  const saveEdit = (id) => {
    const updatedExp = { id, role, company, period };
    dispatch({ type: "UPDATE_EXPERIENCE", payload: updatedExp });
    setEditingId(null);
  };

  const removeExp = (id) => {
    dispatch({ type: "DELETE_EXPERIENCE", payload: id });
  };

  return (
    <ul className="space-y-2">
      {state.experiences.map((exp) => (
        <li
          key={exp.id}
          className="flex justify-between items-center border p-3 rounded"
        >
          {editingId === exp.id ? (
            <div className="flex-1 space-y-2">
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => saveEdit(exp.id)}
                  className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                >
                  저장
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="px-3 py-1 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
                >
                  취소
                </button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <p className="font-semibold">
                  {exp.role} @ {exp.company}
                </p>
                <p className="text-sm text-gray-600">{exp.period}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(exp)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  수정
                </button>
                <button
                  onClick={() => removeExp(exp.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  삭제
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ExperienceList;

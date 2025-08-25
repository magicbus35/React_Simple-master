import React, { useState } from "react";
import { useAppContext } from "../state/AppContext";

const SkillList = () => {
  const { state, dispatch } = useAppContext();
  const [editingId, setEditingId] = useState(null);
  const [skillName, setSkillName] = useState("");

  const startEdit = (s) => {
    setEditingId(s.id);
    setSkillName(s.name);
  };

  const saveEdit = (id) => {
    const updatedSkill = { id, name: skillName };
    dispatch({ type: "UPDATE_SKILL", payload: updatedSkill });
    setEditingId(null);
  };

  const removeSkill = (id) => {
    dispatch({ type: "DELETE_SKILL", payload: id });
  };

  return (
    <ul className="space-y-2">
      {state.skills.map((s) => (
        <li
          key={s.id}
          className="flex justify-between items-center border p-3 rounded"
        >
          {editingId === s.id ? (
            <div className="flex-1 flex gap-2">
              <input
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => saveEdit(s.id)}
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
          ) : (
            <>
              <span>{s.name}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(s)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  수정
                </button>
                <button
                  onClick={() => removeSkill(s.id)}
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

export default SkillList;

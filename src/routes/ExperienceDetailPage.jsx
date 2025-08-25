import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../state/AppContext";

export default function ExperienceDetailPage() {
  const { id } = useParams();
  const { state } = useAppContext();
  const navigate = useNavigate();

  const exp = state.experiences.find((e) => e.id === parseInt(id));

  if (!exp) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold">경력을 찾을 수 없습니다 😢</h2>
        <button
          onClick={() => navigate("/profile")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          프로필로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">{exp.role}</h1>
      <p className="text-lg text-gray-700 mb-2">🏢 {exp.company}</p>
      <p className="text-gray-500">📅 {exp.period}</p>

      <div className="mt-6 flex space-x-4">
        <button
          onClick={() => navigate("/profile")}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          뒤로가기
        </button>
        <button
          onClick={() => alert("수정 페이지 준비 중!")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          수정하기
        </button>
      </div>
    </div>
  );
}

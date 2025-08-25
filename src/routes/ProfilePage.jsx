import React from "react";
import { useAppContext } from "../state/AppContext";
import ExperienceForm from "../components/ExperienceForm";
import ExperienceList from "../components/ExperienceList";
import SkillForm from "../components/SkillForm";
import SkillList from "../components/SkillList";

console.log("ExperienceForm:", ExperienceForm);
console.log("ExperienceList:", ExperienceList);
console.log("SkillForm:", SkillForm);
console.log("SkillList:", SkillList);

const ProfilePage = () => {
  const { state, dispatch } = useAppContext();

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">내 프로필</h1>

      {/* 유저 정보 */}
      <div className="bg-white p-4 rounded shadow">
        <p className="text-lg">👤 {state.user?.username}</p>
      </div>

      {/* 경력 추가 / 리스트 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">경력 추가</h2>
          <ExperienceForm />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">경력 리스트</h2>
          <ExperienceList />
        </div>
      </div>

      {/* 스킬 추가 / 리스트 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">스킬 추가</h2>
          <SkillForm />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">스킬 리스트</h2>
          <SkillList />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

import { useState } from "react";
import SkillRow from "../components/SkillRow";

function Skills() {
  const [skills, setSkills] = useState([
    { id: 1, name: "HTML", level: 5, target: 4, notes: "" },
    { id: 2, name: "CSS", level: 3, target: 4, notes: "" },
    { id: 3, name: "JavaScript", level: 2, target: 4, notes: "" },
    { id: 4, name: "React", level: 2, target: 4, notes: "" },
  ]);

  const addSkill = () => {
    const name = prompt("Skill name?");
    if (!name) return;

    setSkills([
      ...skills,
      {
        id: Date.now(),
        name,
        level: 1,
        target: 4,
        notes: "",
      },
    ]);
  };

  const updateSkill = (id, updated) => {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, ...updated } : skill
      )
    );
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Skills</h2>
        <button
          onClick={addSkill}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          + Add
        </button>
      </div>

      <div className="space-y-4">
        {skills.map((skill) => (
          <SkillRow
            key={skill.id}
            skill={skill}
            onUpdate={updateSkill}
            onDelete={deleteSkill}
          />
        ))}
      </div>
    </div>
  );
}

export default Skills;

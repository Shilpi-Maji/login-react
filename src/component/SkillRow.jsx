function SkillRow({ skill, onUpdate, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
      <div className="w-32 font-semibold">{skill.name}</div>

      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            onUpdate(skill.id, { level: Math.max(1, skill.level - 1) })
          }
          className="px-2 py-1 bg-gray-200 rounded"
        >
          –
        </button>

        <span className="w-6 text-center">{skill.level}</span>

        <button
          onClick={() =>
            onUpdate(skill.id, { level: Math.min(5, skill.level + 1) })
          }
          className="px-2 py-1 bg-gray-200 rounded"
        >
          +
        </button>
      </div>

      <select
        value={skill.target}
        onChange={(e) =>
          onUpdate(skill.id, { target: Number(e.target.value) })
        }
        className="border rounded px-2 py-1"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>

      <input
        placeholder="What's next?"
        value={skill.notes}
        onChange={(e) =>
          onUpdate(skill.id, { notes: e.target.value })
        }
        className="flex-1 border rounded px-3 py-1"
      />

      <button
        onClick={() => onDelete(skill.id)}
        className="text-red-600 font-medium"
      >
        Delete
      </button>
    </div>
  );
}

export default SkillRow;

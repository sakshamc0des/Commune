import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";

const SkillsSection = ({ userData, isOwnProfile, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [skills, setSkills] = useState(userData.skills || []);
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    setSkills(userData.skills || []);
  }, [userData.skills]);

  const addSkill = () => {
    const skill = newSkill.trim();
    if (skill && !skills.some((existing) => existing.toLowerCase() === skill.toLowerCase())) {
      setSkills([...skills, skill]);
      setNewSkill("");
    }
  };

  const saveSkills = () => {
    onSave({ skills });
    setIsEditing(false);
  };

  return (
    <section className="app-card rounded-3xl p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="app-muted text-xs font-bold uppercase tracking-[0.16em]">What you bring</p>
          <h2 className="mt-1 text-xl font-bold">Skills</h2>
        </div>
        {isOwnProfile && (
          <button type="button" onClick={() => setIsEditing(!isEditing)} className="app-muted rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-[var(--soft)] hover:text-[var(--ink)]">
            {isEditing ? "Close" : "Edit"}
          </button>
        )}
      </div>

      {skills.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span key={`${skill}-${index}`} className="app-soft inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium">
              {skill}
              {isEditing && (
                <button type="button" aria-label={`Remove ${skill}`} onClick={() => setSkills(skills.filter((_, skillIndex) => skillIndex !== index))} className="app-muted hover:text-red-600">
                  <X size={14} />
                </button>
              )}
            </span>
          ))}
        </div>
      ) : (
        <p className="app-muted mt-4 text-sm">
          {isOwnProfile ? "Add a few skills so collaborators can find you." : "No skills have been added yet."}
        </p>
      )}

      {isEditing && (
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            placeholder="e.g. React, research, prototyping"
            value={newSkill}
            onChange={(event) => setNewSkill(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addSkill(); } }}
            className="app-input min-h-11 flex-1 rounded-xl px-3 text-sm outline-none focus:border-[#2457ff]"
          />
          <button type="button" onClick={addSkill} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--soft)] px-4 text-sm font-bold">
            <Plus size={16} /> Add skill
          </button>
          <button type="button" onClick={saveSkills} className="min-h-11 rounded-xl bg-[#2457ff] px-5 text-sm font-bold text-white hover:bg-[#1744d8]">
            Save
          </button>
        </div>
      )}
    </section>
  );
};

export default SkillsSection;

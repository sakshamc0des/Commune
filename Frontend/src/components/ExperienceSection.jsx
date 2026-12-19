import { useEffect, useState } from "react";
import { BriefcaseBusiness, Plus, X } from "lucide-react";
import { formatDate } from "../utils/dateUtils";

const emptyExperience = {
  title: "",
  company: "",
  startDate: "",
  endDate: "",
  description: "",
  currentlyWorking: false,
};

const ExperienceSection = ({ userData, isOwnProfile, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [experiences, setExperiences] = useState(userData.experience || []);
  const [newExperience, setNewExperience] = useState(emptyExperience);

  useEffect(() => {
    setExperiences(userData.experience || []);
  }, [userData.experience]);

  const addExperience = () => {
    if (!newExperience.title.trim() || !newExperience.company.trim() || !newExperience.startDate) return;
    setExperiences([...experiences, { ...newExperience }]);
    setNewExperience(emptyExperience);
  };

  const saveExperiences = () => {
    onSave({ experience: experiences });
    setIsEditing(false);
  };

  const inputClass = "app-input mb-2 w-full rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#2457ff]";
  const rows = [
    ["title", "Role or position"],
    ["company", "Organization or project"],
  ];

  return (
    <section className="app-card rounded-3xl p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="app-muted text-xs font-bold uppercase tracking-[0.16em]">Your journey</p>
          <h2 className="mt-1 text-xl font-bold">Experience</h2>
        </div>
        {isOwnProfile && (
          <button type="button" onClick={() => setIsEditing(!isEditing)} className="app-muted rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-[var(--soft)] hover:text-[var(--ink)]">
            {isEditing ? "Close" : "Edit"}
          </button>
        )}
      </div>

      {experiences.length ? (
        <div className="mt-5 space-y-5">
          {experiences.map((experience, index) => (
            <article key={experience._id || `${experience.title}-${index}`} className="flex gap-4">
              <span className="app-soft grid h-11 w-11 shrink-0 place-items-center rounded-2xl">
                <BriefcaseBusiness size={19} />
              </span>
              <div className="min-w-0 flex-1 border-b border-[var(--line)] pb-5 last:border-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{experience.title}</h3>
                    <p className="app-muted mt-0.5 text-sm">{experience.company}</p>
                    <p className="app-muted mt-1 text-xs">
                      {experience.startDate ? formatDate(experience.startDate) : "Start date not added"}
                      {" – "}
                      {experience.endDate ? formatDate(experience.endDate) : "Present"}
                    </p>
                  </div>
                  {isEditing && (
                    <button type="button" aria-label={`Remove ${experience.title}`} onClick={() => setExperiences(experiences.filter((_, itemIndex) => itemIndex !== index))} className="app-muted rounded-full p-2 hover:bg-red-500/10 hover:text-red-600">
                      <X size={16} />
                    </button>
                  )}
                </div>
                {experience.description && <p className="app-muted mt-3 whitespace-pre-line text-sm leading-6">{experience.description}</p>}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="app-muted mt-4 text-sm">
          {isOwnProfile ? "Add a role, internship, research project, or meaningful volunteer experience." : "No experience has been added yet."}
        </p>
      )}

      {isEditing && (
        <div className="app-soft mt-5 rounded-2xl p-4">
          <h3 className="mb-3 text-sm font-bold">Add an experience</h3>
          {rows.map(([field, placeholder]) => (
            <input
              key={field}
              type="text"
              placeholder={placeholder}
              value={newExperience[field]}
              onChange={(event) => setNewExperience({ ...newExperience, [field]: event.target.value })}
              className={inputClass}
            />
          ))}
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="app-muted text-xs">
              Start date
              <input type="date" value={newExperience.startDate} onChange={(event) => setNewExperience({ ...newExperience, startDate: event.target.value })} className={inputClass} />
            </label>
            {!newExperience.currentlyWorking && (
              <label className="app-muted text-xs">
                End date
                <input type="date" value={newExperience.endDate} onChange={(event) => setNewExperience({ ...newExperience, endDate: event.target.value })} className={inputClass} />
              </label>
            )}
          </div>
          <label className="app-muted mb-3 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={newExperience.currentlyWorking}
              onChange={(event) => setNewExperience({
                ...newExperience,
                currentlyWorking: event.target.checked,
                endDate: event.target.checked ? "" : newExperience.endDate,
              })}
            />
            I currently work or contribute here
          </label>
          <textarea
            placeholder="What did you work on or learn?"
            value={newExperience.description}
            onChange={(event) => setNewExperience({ ...newExperience, description: event.target.value })}
            className={`${inputClass} min-h-20 resize-y`}
            rows={3}
          />
          <div className="flex flex-wrap justify-between gap-2">
            <button type="button" onClick={addExperience} className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold">
              <Plus size={16} /> Add experience
            </button>
            <button type="button" onClick={saveExperiences} className="rounded-full bg-[#2457ff] px-5 py-2 text-sm font-bold text-white hover:bg-[#1744d8]">
              Save changes
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExperienceSection;

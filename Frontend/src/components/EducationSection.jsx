import { useEffect, useState } from "react";
import { GraduationCap, Plus, X } from "lucide-react";

const emptyEducation = { school: "", fieldOfStudy: "", startYear: "", endYear: "" };

const EducationSection = ({ userData, isOwnProfile, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [educations, setEducations] = useState(userData.education || []);
  const [newEducation, setNewEducation] = useState(emptyEducation);

  useEffect(() => {
    setEducations(userData.education || []);
  }, [userData.education]);

  const addEducation = () => {
    if (!newEducation.school.trim() || !newEducation.fieldOfStudy.trim() || !newEducation.startYear) return;
    setEducations([...educations, { ...newEducation }]);
    setNewEducation(emptyEducation);
  };

  const saveEducation = () => {
    onSave({ education: educations });
    setIsEditing(false);
  };

  const inputClass = "app-input mb-2 w-full rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#2457ff]";

  return (
    <section className="app-card rounded-3xl p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="app-muted text-xs font-bold uppercase tracking-[0.16em]">Learning</p>
          <h2 className="mt-1 text-xl font-bold">Education</h2>
        </div>
        {isOwnProfile && (
          <button type="button" onClick={() => setIsEditing(!isEditing)} className="app-muted rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-[var(--soft)] hover:text-[var(--ink)]">
            {isEditing ? "Close" : "Edit"}
          </button>
        )}
      </div>

      {educations.length ? (
        <div className="mt-5 space-y-5">
          {educations.map((education, index) => (
            <article key={education._id || `${education.school}-${index}`} className="flex gap-4">
              <span className="app-soft grid h-11 w-11 shrink-0 place-items-center rounded-2xl">
                <GraduationCap size={20} />
              </span>
              <div className="flex min-w-0 flex-1 items-start justify-between gap-3 border-b border-[var(--line)] pb-5 last:border-0 last:pb-0">
                <div>
                  <h3 className="font-bold">{education.school}</h3>
                  <p className="app-muted mt-0.5 text-sm">{education.fieldOfStudy}</p>
                  <p className="app-muted mt-1 text-xs">{education.startYear || "Year not added"} – {education.endYear || "Present"}</p>
                </div>
                {isEditing && (
                  <button type="button" aria-label={`Remove ${education.school}`} onClick={() => setEducations(educations.filter((_, itemIndex) => itemIndex !== index))} className="app-muted rounded-full p-2 hover:bg-red-500/10 hover:text-red-600">
                    <X size={16} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="app-muted mt-4 text-sm">
          {isOwnProfile ? "Add your school, program, or area of study." : "No education details have been added yet."}
        </p>
      )}

      {isEditing && (
        <div className="app-soft mt-5 rounded-2xl p-4">
          <h3 className="mb-3 text-sm font-bold">Add education</h3>
          <input type="text" placeholder="School or institution" value={newEducation.school} onChange={(event) => setNewEducation({ ...newEducation, school: event.target.value })} className={inputClass} />
          <input type="text" placeholder="Field of study" value={newEducation.fieldOfStudy} onChange={(event) => setNewEducation({ ...newEducation, fieldOfStudy: event.target.value })} className={inputClass} />
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="app-muted text-xs">
              Start year
              <input type="number" min="1950" max="2100" placeholder="2024" value={newEducation.startYear} onChange={(event) => setNewEducation({ ...newEducation, startYear: event.target.value })} className={inputClass} />
            </label>
            <label className="app-muted text-xs">
              End year
              <input type="number" min="1950" max="2100" placeholder="2028" value={newEducation.endYear} onChange={(event) => setNewEducation({ ...newEducation, endYear: event.target.value })} className={inputClass} />
            </label>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <button type="button" onClick={addEducation} className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold">
              <Plus size={16} /> Add education
            </button>
            <button type="button" onClick={saveEducation} className="rounded-full bg-[#2457ff] px-5 py-2 text-sm font-bold text-white hover:bg-[#1744d8]">
              Save changes
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default EducationSection;

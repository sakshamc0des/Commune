import { useEffect, useState } from "react";

const AboutSection = ({ userData, isOwnProfile, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [about, setAbout] = useState(userData.about || "");

  useEffect(() => {
    setAbout(userData.about || "");
  }, [userData.about]);

  const handleSave = () => {
    onSave({ about });
    setIsEditing(false);
  };

  return (
    <section className="app-card rounded-3xl p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="app-muted text-xs font-bold uppercase tracking-[0.16em]">Introduction</p>
          <h2 className="mt-1 text-xl font-bold">About</h2>
        </div>
        {isOwnProfile && !isEditing && (
          <button type="button" onClick={() => setIsEditing(true)} className="app-muted rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-[var(--soft)] hover:text-[var(--ink)]">
            Edit
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="mt-4">
          <textarea
            value={about}
            onChange={(event) => setAbout(event.target.value)}
            className="app-input min-h-32 w-full resize-y rounded-2xl p-4 text-sm leading-6 outline-none focus:border-[#2457ff]"
            rows={5}
            maxLength={1200}
            placeholder="Share what you are learning, building, or looking to collaborate on."
          />
          <div className="app-muted mt-2 flex items-center justify-between text-xs">
            <span>Keep it personal and specific.</span>
            <span>{about.length}/1200</span>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button type="button" onClick={() => { setAbout(userData.about || ""); setIsEditing(false); }} className="app-soft app-muted rounded-full px-4 py-2 text-sm font-semibold">
              Cancel
            </button>
            <button type="button" onClick={handleSave} className="rounded-full bg-[#2457ff] px-5 py-2 text-sm font-bold text-white hover:bg-[#1744d8]">
              Save
            </button>
          </div>
        </div>
      ) : (
        <p className={`mt-4 whitespace-pre-line text-sm leading-7 ${userData.about ? "" : "app-muted"}`}>
          {userData.about || (isOwnProfile
            ? "Add a short introduction about your interests, projects, and what you hope to find on Commune."
            : "No introduction has been added yet.")}
        </p>
      )}
    </section>
  );
};

export default AboutSection;

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Search, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { axiosInstance } from "./axios";

export default function QaPeoplePage() {
  const [search, setSearch] = useState("");
  const { data: students = [], isLoading, isError } = useQuery({
    queryKey: ["qaStudentDirectory"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/user/qa/students");
      return data;
    },
    enabled: import.meta.env.VITE_QA_MODE === "true",
  });

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return students;
    return students.filter((student) =>
      [student.fullName, student.userName, student.headline, student.location, ...(student.skills || [])]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term)),
    );
  }, [search, students]);

  if (import.meta.env.VITE_QA_MODE !== "true") return null;

  return (
    <main className="app-page min-h-screen px-4 pb-12 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="app-card overflow-hidden rounded-3xl p-6 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="app-muted text-xs font-black uppercase tracking-[.16em]">Local QA environment</p>
              <h1 className="display-serif mt-2 text-4xl sm:text-5xl">Student profiles</h1>
              <p className="app-muted mt-3 max-w-2xl text-sm leading-6">
                Synthetic profiles for testing Commune. These are sample accounts, not real people.
              </p>
            </div>
            <span className="app-soft inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold">
              <Users size={17} /> {students.length} profiles
            </span>
          </div>

          <label className="app-input mt-7 flex h-12 items-center gap-3 rounded-xl px-4 focus-within:border-[#2457ff]">
            <Search size={17} className="app-muted shrink-0" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, skill, username, or location"
              aria-label="Search QA student profiles"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </label>

          {isLoading ? (
            <p className="app-muted mt-6 text-sm">Loading student profiles…</p>
          ) : isError ? (
            <p role="alert" className="mt-6 text-sm text-red-700">Could not load QA profiles. Check that the QA API is running.</p>
          ) : filteredStudents.length ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredStudents.map((student) => (
                <Link
                  key={student._id}
                  to={`/profile/${student.userName}`}
                  className="app-card-raised group rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[var(--soft)] font-bold text-[#2457ff]">
                      <span aria-hidden="true">{student.fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span>
                      <img
                        src={student.profilePicture || "/avatar.png"}
                        alt=""
                        className="absolute h-12 w-12 rounded-2xl object-cover"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate font-bold group-hover:text-[#2457ff]">{student.fullName}</h2>
                      <p className="app-muted truncate text-xs">@{student.userName}</p>
                    </div>
                  </div>
                  <p className="app-muted mt-4 line-clamp-2 min-h-10 text-sm">{student.headline}</p>
                  <p className="app-muted mt-3 flex items-center gap-1.5 text-xs">
                    <MapPin size={14} /> {student.location || "Location not added"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(student.skills || []).slice(0, 3).map((skill) => (
                      <span key={skill} className="app-soft app-muted rounded-full px-2.5 py-1 text-[11px]">{skill}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="app-soft app-muted mt-6 rounded-xl p-4 text-sm">
              {search ? "No profiles match your search." : "No QA student profiles found in this database."}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

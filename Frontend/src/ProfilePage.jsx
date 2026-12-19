import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BriefcaseBusiness, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { axiosInstance } from "./axios";
import { useAuth } from "./context/AuthProvider";
import ProfileHeader from "./components/ProfileHeader";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";

const ProfilePage = () => {
  const { username } = useParams();
  const { authUser, setAuthUser } = useAuth();
  const queryClient = useQueryClient();

  const { data: userData, isLoading, isError, error } = useQuery({
    queryKey: ["userProfile", username],
    queryFn: async () => {
      const { data } = await axiosInstance.get(`/user/${username}`);
      return data;
    },
    enabled: Boolean(username),
  });

  const { mutate: updateProfile, isLoading: isSaving } = useMutation({
    mutationFn: (updatedData) => axiosInstance.put("/user/profile", updatedData),
    onSuccess: async ({ data: updatedUser }) => {
      toast.success("Profile updated");
      if (isOwnProfile && updatedUser) {
        setAuthUser(updatedUser);
        localStorage.setItem("User", JSON.stringify(updatedUser));
      }
      await queryClient.invalidateQueries({ queryKey: ["userProfile", username] });
      await queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
    onError: (updateError) => {
      toast.error(updateError.response?.data?.message || "Could not update your profile");
    },
  });

  if (isLoading) {
    return (
      <main className="app-page px-4 py-10 lg:px-8">
        <div className="mx-auto max-w-5xl animate-pulse space-y-4">
          <div className="app-card h-64 rounded-3xl" />
          <div className="app-card h-32 rounded-3xl" />
          <div className="app-card h-48 rounded-3xl" />
        </div>
      </main>
    );
  }

  if (isError) {
    const notFound = error.response?.status === 404;
    return (
      <main className="app-page px-4 py-20 lg:px-8">
        <section className="app-card mx-auto max-w-xl rounded-3xl p-8 text-center">
          <h1 className="display-serif text-4xl">{notFound ? "Profile not found" : "Couldn't load this profile"}</h1>
          <p className="app-muted mt-3">
            {notFound ? "Check the username or explore the Commune network." : "Please try again in a moment."}
          </p>
          <Link to="/network" className="mt-6 inline-flex rounded-full bg-[#2457ff] px-5 py-3 text-sm font-bold text-white">
            Explore people
          </Link>
        </section>
      </main>
    );
  }

  const isOwnProfile = Boolean(authUser?._id && userData?._id && authUser._id === userData._id);
  const isAuthenticated = Boolean(authUser);
  const connectionCount = userData.connectionCount ?? userData.connections?.length ?? 0;
  const skills = userData.skills || [];
  const education = userData.education || [];
  const experience = userData.experience || [];
  const interests = userData.interests || [];
  const githubUsername = userData.githubUsername?.trim();
  const githubUrl = githubUsername
    ? `https://github.com/${encodeURIComponent(githubUsername)}`
    : null;

  return (
    <main className="app-page min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          <ProfileHeader
            userData={userData}
            isOwnProfile={isOwnProfile}
            isSaving={isSaving}
            onSave={(updatedData) => updateProfile(updatedData)}
          />
          {isAuthenticated && (
            <>
              <AboutSection userData={userData} isOwnProfile={isOwnProfile} onSave={updateProfile} />
              <ExperienceSection userData={userData} isOwnProfile={isOwnProfile} onSave={updateProfile} />
              <EducationSection userData={userData} isOwnProfile={isOwnProfile} onSave={updateProfile} />
            </>
          )}
          {userData.skills?.length > 0 && (
            <SkillsSection userData={userData} isOwnProfile={isOwnProfile} onSave={updateProfile} />
          )}
          {!isAuthenticated && (
            <section className="app-card rounded-3xl p-5 sm:p-7">
              <h2 className="font-bold">More profile details are for members</h2>
              <p className="app-muted mt-2 text-sm leading-6">
                Sign in to view shared introductions, experience, and education—and connect with people on Commune.
              </p>
              <Link to="/login" className="mt-4 inline-flex rounded-full bg-[#2457ff] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1744d8]">
                Log in to Commune
              </Link>
            </section>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
          <section className="app-card rounded-3xl p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em]">Profile snapshot</h2>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="app-soft rounded-2xl p-3">
                <p className="text-xl font-bold">{connectionCount}</p>
                <p className="app-muted mt-1 text-[11px]">Connections</p>
              </div>
              <div className="app-soft rounded-2xl p-3">
                <p className="text-sm font-bold">{isAuthenticated ? experience.length : "Private"}</p>
                <p className="app-muted mt-1 text-[11px]">Experience</p>
              </div>
              <div className="app-soft rounded-2xl p-3">
                <p className="text-xl font-bold">{skills.length}</p>
                <p className="app-muted mt-1 text-[11px]">Skills</p>
              </div>
            </div>
            <div className="app-muted mt-5 flex items-start gap-3 text-sm">
              <MapPin size={17} className="mt-0.5 shrink-0" />
              <span>{userData.location || "Location not added"}</span>
            </div>
            {isAuthenticated && education[0] && (
              <div className="app-muted mt-4 flex items-start gap-3 text-sm">
                <GraduationCap size={17} className="mt-0.5 shrink-0" />
                <span>{education[0].school}</span>
              </div>
            )}
            {isAuthenticated && experience[0] && (
              <div className="app-muted mt-4 flex items-start gap-3 text-sm">
                <BriefcaseBusiness size={17} className="mt-0.5 shrink-0" />
                <span>{experience[0].title}{experience[0].company ? ` at ${experience[0].company}` : ""}</span>
              </div>
            )}
            {isAuthenticated && githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2457ff] hover:underline"
              >
                View GitHub profile
              </a>
            )}
          </section>

          {isAuthenticated && <section className="app-card rounded-3xl p-5">
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-[#2457ff]" />
              <h2 className="text-sm font-bold uppercase tracking-[0.14em]">Interests</h2>
            </div>
            {interests.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span key={interest} className="app-soft app-muted rounded-full px-3 py-1.5 text-xs">
                    {interest}
                  </span>
                ))}
              </div>
            ) : (
              <p className="app-muted mt-3 text-sm">
                {isOwnProfile ? "Add a few interests to help people find common ground." : "No interests shared yet."}
              </p>
            )}
          </section>}
        </aside>
      </div>
    </main>
  );
};

export default ProfilePage;

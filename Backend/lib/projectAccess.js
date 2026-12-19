const idString = (value) => {
  if (!value) return null;
  return String(value._id || value);
};

export function isProjectMember(user, project) {
  const userId = idString(user?._id || user?.id);
  if (!userId) return false;
  return idString(project.owner) === userId
    || (project.members || []).some((member) => idString(member.user) === userId);
}

export function canAccessProject(user, project) {
  if (isProjectMember(user, project)) return true;
  if (project.visibility === 'public') return true;
  if (project.visibility !== 'organization') return false;

  const userOrganization = idString(user?.organization);
  const projectOrganization = idString(project.organization);
  return Boolean(userOrganization && projectOrganization && userOrganization === projectOrganization);
}

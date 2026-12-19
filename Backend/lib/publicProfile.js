const guestFields = [
  '_id',
  'fullName',
  'userName',
  'profilePicture',
  'headline',
  'location',
  'skills',
];

const memberFields = [
  ...guestFields,
  'bannerImg',
  'about',
  'experience',
  'education',
  'interests',
  'githubUsername',
];

export function serializePublicProfile(user, { isAuthenticated = false } = {}) {
  const source = typeof user?.toObject === 'function' ? user.toObject() : user;
  if (!source) return null;

  const fields = isAuthenticated ? memberFields : guestFields;
  const profile = Object.fromEntries(
    fields
      .filter((field) => source[field] !== undefined)
      .map((field) => [field, source[field]]),
  );
  profile.connectionCount = Array.isArray(source.connections) ? source.connections.length : 0;
  return profile;
}

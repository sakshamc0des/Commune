import { useEffect, useState } from "react";

const getIdentity = (identity) => {
  if (typeof identity === "string" || typeof identity === "number") return String(identity);
  if (!identity) return "commune-member";
  return String(
    identity._id ||
      identity.id ||
      identity.username ||
      identity.userName ||
      identity.email ||
      identity.fullName ||
      identity.name ||
      "commune-member",
  );
};

const getDefaultAvatar = (identity) => {
  const value = getIdentity(identity);
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  const avatarNumber = (hash % 60) + 1;
  return `/avatars/qa-student-${String(avatarNumber).padStart(2, "0")}.svg`;
};

const isPlaceholderAvatar = (src) =>
  !src || /(?:^|\/)avatar\.png(?:[?#].*)?$/i.test(src);

export default function Avatar({ src, user, identity, onError, ...imageProps }) {
  const fallbackSrc = getDefaultAvatar(identity || user);
  const [imageSrc, setImageSrc] = useState(
    isPlaceholderAvatar(src) ? fallbackSrc : src,
  );

  useEffect(() => {
    setImageSrc(isPlaceholderAvatar(src) ? fallbackSrc : src);
  }, [src, fallbackSrc]);

  const handleError = (event) => {
    if (imageSrc !== fallbackSrc) {
      setImageSrc(fallbackSrc);
      return;
    }
    onError?.(event);
  };

  return <img {...imageProps} src={imageSrc} onError={handleError} />;
}

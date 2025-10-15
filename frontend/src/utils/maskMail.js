export const mask = (mail) => {
  const [email, domain] = mail?.split("@");
  const slicing = email?.slice(0, 2);
  const masked = slicing + "*".repeat(email?.length - 2);
  return `${masked}@${domain}`;
};

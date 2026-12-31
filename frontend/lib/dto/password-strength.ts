export function passwordStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0;

  const meetsRules = password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
  if (!meetsRules) return 1;

  const long = password.length >= 12;
  const varied = /[^A-Za-z0-9]/.test(password) || (/[a-z]/.test(password) && /[A-Z]/.test(password));
  return (2 + Number(long) + Number(varied)) as 2 | 3 | 4;
}
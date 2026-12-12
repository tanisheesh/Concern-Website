const ALLOWED_EMAILS = new Set([
  'concernrehab@gmail.com',
  'concernrehabb@gmail.com',
]);

export function isAllowedAdmin(email: string | undefined): boolean {
  return ALLOWED_EMAILS.has(email?.toLowerCase() ?? '');
}

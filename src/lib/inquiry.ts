export const inquiryScopes = [
  "Enterprise IT & Channel Partnerships",
  "Full-Stack Web Engineering",
  "Technical Presales & Advisory",
] as const;

export type Inquiry = {
  name: string;
  email: string;
  organization: string;
  scope: (typeof inquiryScopes)[number];
  message: string;
};

export function parseInquiry(value: unknown): Inquiry | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  if (typeof data.name !== "string" || typeof data.email !== "string" || typeof data.organization !== "string" || typeof data.scope !== "string" || typeof data.message !== "string") return null;

  const name = data.name.trim();
  const email = data.email.trim();
  const organization = data.organization.trim();
  const message = data.message.trim();
  const scope = inquiryScopes.find((item) => item === data.scope);

  if (!name || name.length > 100 || /[\r\n]/.test(name) ||
      email.length > 254 || !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(email) ||
      organization.length > 150 || /[\r\n]/.test(organization) ||
      !scope || !message || message.length > 5000) return null;

  return { name, email, organization, scope, message };
}

// Sign-in messages. The role labels and "Enter Film Studio" are asserted by the e2e suite.
// The film and shot named under the still come from lib/demo-data.ts and are passed in.
export const signIn = {
  metaTitle: "Sign in",
  art: {
    headline: "A clear path through every creative decision.",
    caption: (film: string, code: string, shot: string) =>
      `${film} · Shot ${code}, ${shot}`,
  },
  eyebrow: "Local demonstration",
  title: "Sign in",
  // Under the title while a brief from the landing page waits in this tab.
  briefWaiting: "Sign in to start your project.",
  body: "Choose a demo role. Its documented credentials are filled in for you.",
  rolesLabel: "Development account",
  roles: {
    creator: { label: "Creator", desc: "Full production workspace" },
    reviewer: { label: "Reviewer", desc: "Comments and approvals" },
    admin: { label: "Admin", desc: "System health and usage" },
  },
  email: "Email",
  password: "Password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  submit: "Enter Film Studio",
  failed: "Sign in failed",
  note: "Development only · Passwords are scrypt-hashed in the local seed. No production secrets are sent to the browser.",
};

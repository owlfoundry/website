export const organizationUrl = "https://github.com/owlfoundry";

interface Project {
  id: string;
  name: string;
  category: string;
  summary: string;
  status: string;
  license: string;
  stack: string;
  docsUrl: string;
  repoUrl: string;
  installCommand: string;
}

export const owlAuth: Project = {
  id: "owlauth",
  name: "OwlAuth",
  category: "Authentication & identity",
  summary:
    "Self-hostable authentication for related applications: OAuth/OIDC and passwordless sign-in, sessions, tokens, and first-party SDKs.",
  status: "Beta",
  license: "BSD-3-Clause",
  stack: "Rust · PostgreSQL",
  docsUrl: "https://owlauth-docs.owlfoundry.org",
  repoUrl: `${organizationUrl}/owlauth`,
  installCommand:
    "curl -fsSL https://raw.githubusercontent.com/owlfoundry/owlauth/main/scripts/install.sh | sh",
};

export const projects: readonly Project[] = [owlAuth];

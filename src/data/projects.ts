export const organizationUrl = "https://github.com/owlfoundry";

interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  boundary: string;
  status: string;
  license: string;
  stack: string;
  docsUrl: string;
  repoUrl: string;
  installCommand: string;
  specifications: { title: string; detail: string; lines?: string[] }[];
}

export const owlAuth: Project = {
  id: "owlauth",
  name: "OwlAuth",
  category: "Authentication & identity",
  description:
    "A self-hostable, Project-scoped authentication and identity service. Isolate users between Projects and share them across related Applications. Sign in through GitHub, Google, or a custom OIDC provider, or use passwordless email with one-time codes and magic links.",
  boundary:
    "OwlAuth owns authentication and identity. Your application backend owns business authorization.",
  status: "Beta",
  license: "BSD-3-Clause",
  stack: "Rust · PostgreSQL",
  docsUrl: "https://owlauth-docs.owlfoundry.org",
  repoUrl: `${organizationUrl}/owlauth`,
  installCommand:
    "curl -fsSL https://raw.githubusercontent.com/owlfoundry/owlauth/main/scripts/install.sh | sh",
  specifications: [
    {
      title: "Server & image",
      lines: ["ghcr.io/owlfoundry/owlauth"],
      detail:
        "One server binary embeds the Hosted Authentication UI and the Control Management Console.",
    },
    {
      title: "Runtime SDKs",
      lines: ["TypeScript · @owlauth/client", "Python & Rust · owlauth-client"],
      detail: "First-party clients for the Project Auth Runtime.",
    },
    {
      title: "CLI & agents",
      detail:
        "Endpoint-discovered CLI and remote HTTP MCP for deployment administration.",
    },
    {
      title: "Storage authority",
      detail: "One PostgreSQL authority. No external cache dependency.",
    },
  ],
};

export const projects: readonly Project[] = [owlAuth];

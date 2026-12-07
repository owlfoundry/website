export const organizationUrl = "https://github.com/owlfoundry";
export const discordUrl = "https://discord.gg/b2B6SgHyxb";

interface Guide {
  label: string;
  href: string;
}

interface Project {
  id: string;
  name: string;
  category: string;
  summary: string;
  status: string;
  docsUrl: string;
  repoUrl: string;
  guides: Guide[];
}

const owlAuthDocs = "https://owlauth-docs.owlfoundry.org";

export const owlAuth: Project = {
  id: "owlauth",
  name: "OwlAuth",
  category: "Authentication",
  summary:
    "Self-hosted, project-scoped authentication backed by PostgreSQL\u00A017. Ships as one Rust binary with an embedded sign-in UI and admin console, OIDC, GitHub, and passwordless email sign-in, and SDKs for TypeScript, Python, and Rust.",
  status: "Beta",
  docsUrl: owlAuthDocs,
  repoUrl: `${organizationUrl}/owlauth`,
  guides: [
    { label: "Get started", href: `${owlAuthDocs}/guide/getting-started` },
    { label: "UI & Console", href: `${owlAuthDocs}/guide/web-surfaces` },
    { label: "Architecture", href: `${owlAuthDocs}/guide/architecture` },
    { label: "Deployment", href: `${owlAuthDocs}/guide/deployment` },
    { label: "SDKs", href: `${owlAuthDocs}/guide/sdks` },
    { label: "Releases", href: `${organizationUrl}/owlauth/releases` },
  ],
};

export const projects: readonly Project[] = [owlAuth];

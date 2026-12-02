export const organizationUrl = "https://github.com/owlfoundry";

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
    "Self-hosted authentication for your applications. Sign in with GitHub, Google, any OIDC provider, or passwordless email, with hosted login pages, sessions, and SDKs for TypeScript, Python, and Rust.",
  status: "Beta",
  docsUrl: owlAuthDocs,
  repoUrl: `${organizationUrl}/owlauth`,
  guides: [
    { label: "Architecture", href: `${owlAuthDocs}/guide/architecture` },
    { label: "Deployment", href: `${owlAuthDocs}/guide/deployment` },
    { label: "SDKs", href: `${owlAuthDocs}/guide/sdks` },
    { label: "Releases", href: `${organizationUrl}/owlauth/releases` },
  ],
};

export const projects: readonly Project[] = [owlAuth];

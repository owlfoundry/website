export const organizationUrl = "https://github.com/owlfoundry";
export const discordUrl = "https://discord.gg/b2B6SgHyxb";

interface ProjectLink {
  label: string;
  href: string;
}

interface Project {
  id: "owlagent" | "owlspace" | "owlauth";
  name: string;
  category: string;
  summary: string;
  status: string;
  primary: ProjectLink;
  secondary: ProjectLink[];
  guides: ProjectLink[];
}

const owlAgentDocs = "https://owlagent-docs.owlfoundry.org";
const owlSpaceSite = "https://owlspace.app";
const owlSpaceRepo = `${organizationUrl}/owlspace`;
const owlAuthDocs = "https://owlauth-docs.owlfoundry.org";
const owlAuthRepo = `${organizationUrl}/owlauth`;

export const projects: readonly Project[] = [
  {
    id: "owlagent",
    name: "OwlAgent",
    category: "Agent SDK & Harness",
    summary:
      "Embed a typed Rust agent SDK and production execution harness in your process. Grant each run access to sandbox mounts, browsers, and Computer Use. Commit checkpoints in your own storage and stream progress to an optional AG-UI 1.0 display.",
    status: "v0.2",
    primary: { label: "Read the docs", href: owlAgentDocs },
    secondary: [
      { label: "Source", href: `${organizationUrl}/owlagent` },
      { label: "Crates.io", href: "https://crates.io/crates/owlagent" },
    ],
    guides: [
      { label: "Get started", href: `${owlAgentDocs}/guide/getting-started` },
      { label: "Architecture", href: `${owlAgentDocs}/guide/architecture` },
      { label: "Feature matrix", href: `${owlAgentDocs}/guide/features` },
      { label: "Host runs", href: `${owlAgentDocs}/guide/host-runs` },
      {
        label: "Browser & Computer Use",
        href: `${owlAgentDocs}/guide/browser-and-realtime`,
      },
      {
        label: "AG-UI display",
        href: `${owlAgentDocs}/guide/stream-and-display`,
      },
    ],
  },
  {
    id: "owlspace",
    name: "OwlSpace",
    category: "Agentic Workspace",
    summary:
      "Coordinate people and coding agents across machines on a shared Kanban board. Link tasks, pause for review, and pin the exact file version the next agent needs. Each runtime keeps its own tools, credentials, and approvals.",
    status: "v0.10",
    primary: { label: "Visit owlspace.app", href: owlSpaceSite },
    secondary: [{ label: "Source", href: owlSpaceRepo }],
    guides: [
      {
        label: "ADE architecture",
        href: `${owlSpaceSite}/agentic-development-environment/`,
      },
      { label: "Remote MCP", href: `${owlSpaceSite}/remote-mcp/` },
      {
        label: "Self-host guide",
        href: `${owlSpaceRepo}/blob/main/deploy/self-host/README.md`,
      },
      {
        label: "CLI & agents",
        href: `${owlSpaceRepo}/blob/main/crates/owlspace-cli/README.md`,
      },
      {
        label: "Architecture post",
        href: "/blog/owlspace-cross-machine-ade-architecture/",
      },
      { label: "Releases", href: `${owlSpaceRepo}/releases` },
    ],
  },
  {
    id: "owlauth",
    name: "OwlAuth",
    category: "Authentication",
    summary:
      "Self-host sign-in and administration in one Rust binary backed by PostgreSQL\u00A017. Each project gets its own users, keys, and sessions. Connect GitHub or an OIDC provider, or offer passwordless email sign-in.",
    status: "v0.9",
    primary: { label: "Read the docs", href: owlAuthDocs },
    secondary: [{ label: "Source", href: owlAuthRepo }],
    guides: [
      { label: "Get started", href: `${owlAuthDocs}/guide/getting-started` },
      { label: "UI & Console", href: `${owlAuthDocs}/guide/web-surfaces` },
      { label: "Architecture", href: `${owlAuthDocs}/guide/architecture` },
      { label: "Deployment", href: `${owlAuthDocs}/guide/deployment` },
      { label: "SDKs", href: `${owlAuthDocs}/guide/sdks` },
      { label: "Releases", href: `${owlAuthRepo}/releases` },
    ],
  },
];

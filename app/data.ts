export const shortHash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
  return Math.abs(h).toString(16).padStart(7, '0').slice(0, 7);
};

export const stack: [string, string][] = [
  ['dotnet', '^10.0'],
  ['csharp', '^13.0'],
  ['aspnet-core', '^10.0'],
  ['entity-framework-core', '^10.0'],
  ['nextjs', '^15.0'],
  ['react', '^19.0'],
  ['typescript', '^5.0'],
  ['azure', '^2026.12'],
  ['azure-devops', '^2026.12'],
  ['docker', '^27.0'],
  ['kubernetes', '^1.30'],
  ['mssql-server', '^2022'],
  ['postgresql', '^17.0'],
  ['redis', '^7.0'],
  ['microservices', '^2.0'],
];

export type Skill = {
  name: string;
  status: 'PRIMARY' | 'ACTIVE' | 'MAINTAINED';
  since: number;
  note?: string;
};

export const skills: Skill[] = [
  { name: 'csharp .net', status: 'PRIMARY', since: 2015, note: 'load-bearing' },
  { name: 'aspnet-core-web-api', status: 'PRIMARY', since: 2019 },
  { name: 'nextjs react typescript', status: 'PRIMARY', since: 2026, note: 'full-stack' },
  { name: 'microservices', status: 'PRIMARY', since: 2022 },
  { name: 'clean-architecture cqrs', status: 'ACTIVE', since: 2026 },
  { name: 'entity-framework-core', status: 'ACTIVE', since: 2019 },
  { name: 'azure', status: 'ACTIVE', since: 2022 },
  { name: 'azure-devops-cicd', status: 'ACTIVE', since: 2022 },
  { name: 'kubernetes docker', status: 'ACTIVE', since: 2022 },
  { name: 'postgresql redis', status: 'ACTIVE', since: 2026 },
  { name: 'signalr hangfire', status: 'ACTIVE', since: 2026 },
  { name: 'mssql-server', status: 'MAINTAINED', since: 2015 },
  { name: 'git', status: 'PRIMARY', since: 2015 },
];

export type Service = {
  id: string;
  slug: string;
  title: string;
  company: string;
  description: string;
  arch: string[];
  stack: string[];
  impact: string[];
};

export const services: Service[] = [
  {
    id: 'svc_01',
    slug: 'wasportal.westernarch.app',
    title: 'Healthcare Staffing Portal',
    company: 'Western Arch Staffing',
    description:
      'Built the API from scratch in .NET 10 and PostgreSQL with Clean Architecture and CQRS. Wrote the Next.js front end too — 35+ pages covering shifts, shift swaps, timesheets, leave and onboarding.',
    arch: ['next.js', 'api', '.net 10', 'postgresql', 'redis'],
    stack: ['C#', '.NET 10', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'SignalR'],
    impact: ['35+ screens', '2FA + SignalR chat', 'iCal export'],
  },
  {
    id: 'svc_02',
    slug: 'wasportal.components.lib',
    title: 'Reusable UI Component Library',
    company: 'Western Arch Staffing',
    description:
      'Design-system-grade component library: data tables, forms, modals, toasts, KPI cards — styled with Tailwind CSS, with charts built in Recharts.',
    arch: ['react', 'tailwind', 'recharts', 'storybook'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    impact: ['Consistent UX', 'Reusable across apps'],
  },
  {
    id: 'svc_03',
    slug: 'grundfos.iot.notifications',
    title: 'IoT Notification & Firmware Service',
    company: 'Grundfos Philippines',
    description:
      'Maintained notification and firmware-update services for connected water pumps. Migrated 8 microservices from Azure on-premise to Azure Kubernetes Service with zero downtime.',
    arch: ['devices', 'gateway', 'k8s', 'azure'],
    stack: ['ASP.NET Core', 'Microservices', 'Kubernetes', 'Azure DevOps'],
    impact: ['Zero-downtime migration', '8 services migrated'],
  },
  {
    id: 'svc_04',
    slug: 'alm.securitybank.internal',
    title: 'Asset & Liability Management System',
    company: 'Security Bank Corporation',
    description:
      'Tech lead on the bank\'s ALM system, which forecasts cash flows for its assets and liabilities. Also supported the treasury system and other third-party apps.',
    arch: ['ui', '.net', 'mssql'],
    stack: ['C#', '.NET Framework', 'MS SQL'],
    impact: ['Cash-flow forecasting', 'Tech lead'],
  },
  {
    id: 'svc_05',
    slug: 'recon.securitybank.internal',
    title: 'Interbank Reconciliation System',
    company: 'Security Bank Corporation',
    description:
      'Automated interbank reconciliation in SQL Server — about 80% less manual work and 99.9% accurate.',
    arch: ['import', '.net', 'mssql', 'report'],
    stack: ['C#', 'SQL Server'],
    impact: ['80% less manual work', '99.9% accuracy'],
  },
  {
    id: 'svc_06',
    slug: 'iss.datacollect.vsto',
    title: 'Office Add-in & Change Log',
    company: 'Institutional Shareholder Services',
    description:
      'Added a change log for every user edit so compliance checks went from days to seconds. Built screens for the team\'s Office add-in in C#, VSTO and MVVM.',
    arch: ['office', 'vsto', 'mvvm', 'db'],
    stack: ['C#', 'VSTO', 'MVVM'],
    impact: ['Compliance: days to seconds', 'Day-to-day maintenance'],
  },
  {
    id: 'svc_07',
    slug: 'fleethq.goodyear.web',
    title: 'FleetHQ Call Center App',
    company: 'Goodyear Philippines',
    description:
      'Added features to FleetHQ, the ASP.NET app the call center runs on, and fixed production issues.',
    arch: ['web', 'aspnet', 'db'],
    stack: ['ASP.NET', 'C#'],
    impact: ['New features shipped', 'Production support'],
  },
  {
    id: 'svc_08',
    slug: 'deals.securitybank.internal',
    title: 'Deal File Loader',
    company: 'Security Bank Corporation',
    description:
      'Built a tool that loads traders\' deal files into the treasury system.',
    arch: ['file', '.net', 'mssql', 'treasury'],
    stack: ['C#', '.NET', 'SQL Server'],
    impact: ['Automated imports'],
  },
  {
    id: 'svc_09',
    slug: 'issues.securitybank.internal',
    title: 'Issue Tracker',
    company: 'Security Bank Corporation',
    description:
      'Built an issue tracker for bank projects.',
    arch: ['ui', '.net', 'mssql'],
    stack: ['C#', 'MS SQL'],
    impact: ['Project tracking'],
  },
];

export type LogEntry = {
  date: string;
  type: string;
  scope: string;
  message: string;
  bullets: string[];
  current?: boolean;
};

export const log: LogEntry[] = [
  {
    date: '2026-01-15',
    type: 'feat',
    scope: 'western-arch',
    message: 'joined as Full Stack Developer (Backend-focused)',
    bullets: [
      'Designed and built backend in .NET 10 with Clean Architecture and CQRS (MediatR)',
      'Built 35+ page Next.js / React / TypeScript frontend for staffing portal',
      'Implemented JWT + 2FA auth, real-time chat with SignalR, background jobs with Hangfire',
      'Created reusable UI component library with Tailwind CSS and Recharts',
      'Added observability with OpenTelemetry; covered API with xUnit + Moq tests',
      'Containerized with Docker and deployed on Microsoft Azure',
    ],
    current: true,
  },
  {
    date: '2022-03-14',
    type: 'feat',
    scope: 'grundfos',
    message: 'IoT Application Developer — 3 years',
    bullets: [
      'Migrated 8 microservices from Azure on-premise to Azure Kubernetes Service with zero downtime',
      'Maintained notification and firmware-update services for connected water pumps',
      'Also wrote REST APIs and a few ASP.NET MVC screens',
    ],
  },
  {
    date: '2022-01-05',
    type: 'feat',
    scope: 'goodyear',
    message: 'shipped FleetHQ enhancements as Digital Developer',
    bullets: [
      'Delivered new features across user-facing screens and back-end logic',
      'Provided production support for call center operations',
    ],
  },
  {
    date: '2019-08-02',
    type: 'feat',
    scope: 'iss',
    message: 'Application Developer — 3 years',
    bullets: [
      'Built change-log feature cutting compliance queries from days to seconds',
      'Extended VSTO data-collection app with MVVM patterns',
      'Owned ongoing maintenance and user support',
    ],
  },
  {
    date: '2015-11-09',
    type: 'init',
    scope: 'securitybank',
    message: 'first prod commit — Programmer / System Analyst — 4 years',
    bullets: [
      'Technical Lead on Asset & Liability Management (ALM) platform',
      'Built automated reconciliation — 80% less manual work, 99.9% accuracy',
      'Built deal-upload application for treasury system',
      'Built issue tracking system for cross-team collaboration',
    ],
  },
];

export type Adr = {
  id: string;
  title: string;
  status: string;
  date: string;
  context: string;
  decision: string;
  consequence: string[];
};

export const adrs: Adr[] = [
  {
    id: 'ADR-001',
    title: 'Adopt Clean Architecture + CQRS for the staffing portal',
    status: 'accepted',
    date: '2026-02-10',
    context:
      'The staffing portal needed to support 35+ screens across scheduling, timesheets, leave, onboarding and admin, with a backend that multiple front-end clients could consume. A monolithic controller approach would couple business logic to HTTP concerns.',
    decision:
      'Structure the .NET 10 backend with Clean Architecture layers (Domain, Application, Infrastructure, API) and use MediatR for CQRS command/query separation. Validation via FluentValidation pipeline behaviors.',
    consequence: [
      'Each feature is a self-contained handler — easy to test and reason about',
      'New screens wire up as a command or query without touching existing code',
      'Steeper onboarding curve for developers unfamiliar with the pattern',
    ],
  },
  {
    id: 'ADR-002',
    title: 'Migrate IoT notification stack to Azure Kubernetes',
    status: 'accepted',
    date: '2023-02-14',
    context:
      'The legacy notification service ran on fixed VMs with manual deploys. Firmware rollout events caused traffic spikes that exhausted capacity, and any deployment required a maintenance window visible to global customers.',
    decision:
      'Adopt AKS with horizontal pod autoscaling, move deploys into Azure DevOps pipelines, and split the notifier from the firmware orchestrator into two services behind an internal gateway.',
    consequence: [
      'Zero-downtime deploys replaced scheduled maintenance windows',
      'Burst capacity absorbs firmware rollout spikes automatically',
      'Operational complexity rose — on-call had to learn cluster-level debugging',
    ],
  },
  {
    id: 'ADR-003',
    title: 'Split firmware update into its own microservice',
    status: 'accepted',
    date: '2023-06-04',
    context:
      'Firmware OTA updates shared a process with real-time notifications. Long-running rollouts blocked notification throughput, and a bug in either path could take both down.',
    decision:
      'Extract firmware orchestration into a dedicated service with its own queue and datastore. Notifications retain a thin subscription to firmware events for UI status only.',
    consequence: [
      'Failure isolation — firmware bugs no longer impact notification SLA',
      'Each service scales on its own traffic shape',
      'One-off data-consistency work at the service boundary',
    ],
  },
  {
    id: 'ADR-004',
    title: 'Automate inter-bank reconciliation in place of manual matching',
    status: 'accepted',
    date: '2017-09-22',
    context:
      'Recon was matching inter-bank statements against the general ledger by hand. Month-end took three full days and errors compounded downstream.',
    decision:
      'Build a rule-based matcher driven by SQL Server procedures with an exception queue for human review. Keep the UX familiar so operators trust the output.',
    consequence: [
      '80% reduction in manual processing time',
      '99.9% auto-match accuracy on first pass',
      'Operators shifted from entry clerks to reviewers',
    ],
  },
];

export type Process = {
  pid: number;
  cpu: number;
  name: string;
  status: 'R' | 'S';
  note: string;
};

export const processes: Process[] = [
  { pid: 1421, cpu: 18.4, name: 'gaming.exe', status: 'R', note: 'strategy + multiplayer — keeps problem-solving sharp' },
  { pid: 2087, cpu: 12.7, name: 'basketball.svc', status: 'R', note: 'coordination, quick decisions, team play' },
  { pid: 2104, cpu: 11.2, name: 'volleyball.svc', status: 'R', note: 'timing and communication — like shipping code' },
  { pid: 3319, cpu: 9.8, name: 'badminton.svc', status: 'R', note: 'reflexes and precision drills' },
  { pid: 4402, cpu: 7.5, name: 'swimming.svc', status: 'S', note: 'meditation in motion — endurance' },
  { pid: 1, cpu: 0.1, name: 'work-life-balance', status: 'R', note: 'always running in the background' },
];

export type Education = {
  degree: string;
  school: string;
  years: string;
};

export const education: Education[] = [
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Adamson University, Manila',
    years: '2010 – 2014',
  },
];

export type Availability = {
  status: string;
  timezone: string;
  hours: string;
  overlap: string;
  preference: string;
};

export const availability: Availability = {
  status: 'Open to new opportunities',
  timezone: 'GMT+8 (Philippines)',
  hours: 'AEST / SGT hours',
  overlap: '4–5h CET overlap',
  preference: 'Remote',
};

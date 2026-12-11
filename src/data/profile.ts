export interface VerifiedProfile {
  name: string;
  tagline: string;
  heroHeadline: string;
  signatureLine: string;
  position: string;
  department: string;
  institution: string;
  location: string;
  education: Array<{
    degree: string;
    field?: string;
    institution: string;
  }>;
  shortBioThirdPerson: string;
  introFirstPerson: string;
  researchInterests: string[];
  academicLinks: {
    orcid: string;
    orcidId: string;
    zenodoSearch: string;
    // Owner-pending profile links (omitted until supplied and verified):
    githubProfile?: string;
    googleScholar?: string;
    linkedin?: string;
    cvUrl?: string;
    email?: string;
  };
  lastUpdated: string;
}

export const PROFILE: VerifiedProfile = {
  name: 'Vishesh Panghal',
  tagline: 'Research · Engineering · Education',
  heroHeadline: 'Understanding intelligence. Building reliability.',
  signatureLine: 'From curiosity to discovery.',
  position: 'Assistant Professor',
  department: 'Department of Artificial Intelligence and Data Science',
  institution: 'Poornima Institute of Engineering and Technology (PIET)',
  location: 'Jaipur, India',
  education: [
    {
      degree: 'M.Tech',
      field: 'Data Science',
      institution: 'NIT Jalandhar',
    },
    {
      degree: 'B.Tech',
      field: 'Computer Science and Engineering',
      institution: 'IIIT Kota',
    },
  ],
  shortBioThirdPerson:
    'Vishesh Panghal is an Assistant Professor in the Department of Artificial Intelligence and Data Science at Poornima Institute of Engineering and Technology (PIET), Jaipur, India. His research explores computer vision, healthcare AI, multimodal learning, edge AI, and the reliability of intelligent systems.',
  introFirstPerson:
    'I am an Assistant Professor in the Department of Artificial Intelligence and Data Science at Poornima Institute of Engineering and Technology (PIET), Jaipur. My work investigates how machine learning systems calibrate uncertainty, generalize across cohorts and missing modalities, and remain dependable under real-world operational constraints.',
  researchInterests: [
    'Healthcare AI',
    'Computer Vision',
    'Multimodal Learning',
    'Edge AI',
    'Reliable Machine Learning',
  ],
  academicLinks: {
    orcid: 'https://orcid.org/0009-0004-9355-2011',
    orcidId: '0009-0004-9355-2011',
    zenodoSearch: 'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0004-9355-2011%22',
    githubProfile: 'https://github.com/Vishesh-panghal',
    googleScholar: 'https://scholar.google.com/citations?user=1hRDA22rUXAC',
    linkedin: 'https://www.linkedin.com/in/vishesh-panghal/',
    email: 'pvt.panghal@gmail.com',
  },
  lastUpdated: '2026-12-11',
};

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Primary navigation links strictly reflect implemented Phase 1 routes.
 * Phase 2 destinations (Notebook, Lab, Teaching, Innovation, Now) remain
 * omitted until curated public content is reviewed and enabled.
 */
export const PRIMARY_NAV: NavItem[] = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Open Science', href: '/open-science/' },
  { label: 'About', href: '/about/' },
];

export const FOOTER_NAV: NavItem[] = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Open Science', href: '/open-science/' },
  { label: 'About', href: '/about/' },
  { label: 'Affiliation & Contact', href: '/contact/' },
];

export interface WorkflowStage {
  id: string;
  label: string;
  description: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'curiosity',
    label: 'Curiosity',
    description: 'Noticing failure modes, clinical assumptions, or theoretical gaps.',
  },
  {
    id: 'discovery',
    label: 'Discovery',
    description: 'Literature synthesis, dataset constraints, and problem framing.',
  },
  {
    id: 'hypothesis',
    label: 'Hypothesis',
    description: 'Falsifiable propositions about calibration, interaction, or shift.',
  },
  {
    id: 'experimentation',
    label: 'Experimentation',
    description: 'Controlled factorial runs; unexpected results loop back to discovery.',
  },
  {
    id: 'validation',
    label: 'Validation',
    description: 'Clustered inference, cross-institutional checks, and boundary testing.',
  },
  {
    id: 'documentation',
    label: 'Documentation',
    description: 'Recording assumptions, negative findings, and governance rules.',
  },
  {
    id: 'open-science',
    label: 'Open Science',
    description: 'Versioned, DOI-archived software, tests, and reproducibility manifests.',
  },
  {
    id: 'publication',
    label: 'Publication',
    description: 'Formal peer-reviewed articles, distinct from software releases.',
  },
];

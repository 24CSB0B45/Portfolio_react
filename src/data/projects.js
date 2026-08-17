import synapseImg from '../assets/images/project_synapse.png';
import paperVaultImg from '../assets/images/project_papervault.png';
import agenticCompilerImg from '../assets/images/project_agenticcompiler.png';

const projects = [
  {
    id: 'synapse',
    title: 'Synapse',
    description:
      'A full-stack campus social platform with forums, real-time group spaces, direct messaging, and notifications. Features a tagged/nested-comment forum with a time-decayed trend-score algorithm, plus JWT auth secured behind college-email domain restriction.',
    image: synapseImg,
    techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    codeLink: 'https://github.com/MIRYALA-AVAS/Synapse',
    demoLink: 'https://synapse-lovat.vercel.app',
    features: [
      'Nested-comment forum with a time-decayed trend-score ranking algorithm',
      'Real-time group spaces and direct messaging powered by Socket.io',
      'JWT authentication restricted to verified college-email domains',
      'Live notification feed for replies, mentions, and group activity',
    ],
  },
  {
    id: 'papervault',
    title: 'PaperVault',
    description:
      'A full-stack crypto paper trading simulator streaming live prices for 10+ coins via the CoinGecko API. Implements average-cost-basis accounting, atomic MongoDB-transaction trade execution, a live leaderboard, and portfolio history charts.',
    image: paperVaultImg,
    techStack: ['TypeScript', 'React', 'Node.js', 'Socket.io'],
    codeLink: 'https://github.com/MIRYALA-AVAS/PaperVault',
    demoLink: '',
    features: [
      'Live price streaming for 10+ coins via the CoinGecko API',
      'Average-cost-basis accounting for realistic P&L tracking',
      'Atomic MongoDB-transaction trade execution to prevent race conditions',
      'Live leaderboard and portfolio history charts',
    ],
  },
  {
    id: 'agentic-compiler',
    title: 'Self-Healing Agentic Compiler',
    description:
      'A system that automatically identifies software vulnerabilities and programming errors, applies safe fixes, and verifies correctness with minimal human intervention, combining LLM-based reasoning (Gemini API), AST-based static analysis, agentic feedback loops, and automated verification.',
    image: agenticCompilerImg,
    techStack: ['Python', 'Gemini API', 'AST Analysis'],
    codeLink: 'https://github.com/MIRYALA-AVAS/AgenticCompiler',
    demoLink: '',
    features: [
      'LLM-based reasoning (Gemini API) to propose candidate fixes',
      'AST-based static analysis to localize vulnerabilities and bugs',
      'Agentic feedback loop that iterates until a fix verifies clean',
      'Automated verification stage before any patch is accepted',
    ],
  },
];

export default projects;

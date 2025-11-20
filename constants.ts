import { 
  Github, 
  Linkedin, 
  Mail, 
  MessageCircle, 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Smartphone, 
  Cpu 
} from 'lucide-react';
import { Project, SocialLink, TechSkill } from './types';

export const OWNER_NAME = "Fernando Cardoso";
export const OWNER_TITLE = "Desenvolvedor Front-End / FullStack";
export const HERO_TITLE = "Eu construo interfaces modernas e sistemas de alto impacto.";
export const HERO_SUBTITLE = "Front-End | React | JavaScript";
export const PROFILE_IMAGE_URL = "https://github.com/fernando-apar.png";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Sistema de Orçamento',
    description: 'Uma aplicação completa para controle de orçamento pessoal, permitindo gerenciar receitas, despesas e visualizar relatórios financeiros.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-991310a8f300?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/fernando-apar/orcamento',
    demoUrl: 'https://github.com/fernando-apar/orcamento',
    tags: ['React', 'JavaScript', 'Finance']
  },
  {
    id: '2',
    title: 'Dashboard Analytics',
    description: 'Painel de controle de dados em tempo real com gráficos interativos e relatórios exportáveis.',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    githubUrl: 'https://github.com/fernando-apar/dashboard-analytics',
    demoUrl: '#',
    tags: ['TypeScript', 'Recharts', 'API Integration']
  },
  {
    id: '3',
    title: 'Social App UI',
    description: 'Interface de rede social moderna focada em experiência do usuário e micro-interações.',
    imageUrl: 'https://picsum.photos/600/400?random=3',
    githubUrl: 'https://github.com/fernando-apar/social-app',
    demoUrl: '#',
    tags: ['Vue.js', 'CSS Animations', 'Firebase']
  },
  {
    id: '4',
    title: 'Task Manager Pro',
    description: 'Gerenciador de tarefas estilo Kanban com funcionalidade drag-and-drop e modo escuro.',
    imageUrl: 'https://picsum.photos/600/400?random=4',
    githubUrl: 'https://github.com/fernando-apar/task-manager',
    tags: ['React', 'DnD', 'Redux']
  },
  {
    id: '5',
    title: 'Crypto Tracker',
    description: 'Aplicação para monitoramento de criptomoedas em tempo real utilizando APIs públicas.',
    imageUrl: 'https://picsum.photos/600/400?random=5',
    githubUrl: 'https://github.com/fernando-apar/crypto-tracker',
    demoUrl: '#',
    tags: ['Next.js', 'API', 'Chart.js']
  },
  {
    id: '6',
    title: 'Portfolio V1',
    description: 'Primeira versão do meu portfólio pessoal focado em performance e acessibilidade.',
    imageUrl: 'https://picsum.photos/600/400?random=6',
    githubUrl: 'https://github.com/fernando-apar/portfolio-v1',
    tags: ['HTML', 'SASS', 'JS']
  }
];

export const SKILLS: TechSkill[] = [
  { name: 'React', icon: Code2, color: 'text-blue-400' },
  { name: 'TypeScript', icon: Layout, color: 'text-blue-600' },
  { name: 'Node.js', icon: Server, color: 'text-green-500' },
  { name: 'Tailwind CSS', icon: Smartphone, color: 'text-cyan-400' },
  { name: 'Databases', icon: Database, color: 'text-purple-500' },
  { name: 'System Arch', icon: Cpu, color: 'text-orange-500' },
];

export const SOCIALS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/fernando-apar', icon: Github },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
  { name: 'WhatsApp', url: 'https://whatsapp.com', icon: MessageCircle },
  { name: 'Email', url: 'mailto:example@email.com', icon: Mail },
];
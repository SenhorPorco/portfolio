import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, X, Terminal, ArrowUpRight, FolderOpen, Code } from 'lucide-react';
import { gsap } from 'gsap';

const CATEGORIES = {
  ALL: 'Todos',
  PETS: 'Pets',
  LIMPEZA: 'Limpeza',
  INDUSTRIA: 'Indústria'
};

const PROJECTS = [
  {
    id: 'auau-hotelzinho',
    title: 'AuAu Hotelzinho',
    desc: 'Hospedagem de luxo e creche recreativa para cães com monitoramento 24h.',
    category: CATEGORIES.PETS,
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    challenge: 'Criar uma página amigável e confiável que demonstre o ambiente seguro do hotelzinho, focando em conversão de tutores exigentes.',
    solution: 'Layout leve e moderno com paleta acolhedora, galeria de fotos integrada, lista de serviços com cards interativos e botão direto para WhatsApp.',
    commands: 'cd auau-hotelzinho\nnpm install\nnpm run dev',
    prodUrl: 'https://auau-hotelzinho.vercel.app/'
  },
  {
    id: 'happy-dog-landing',
    title: 'Happy Dog Landing',
    desc: 'Landing page dinâmica para creche canina focada em bem-estar e diversão.',
    category: CATEGORIES.PETS,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Vite'],
    challenge: 'Apresentar a rotina pedagógica e os benefícios das atividades ao ar livre para cães hiperativos.',
    solution: 'Design vibrante e dinâmico, cronograma de atividades semanal interativo e seção de depoimentos estruturada com prova social.',
    commands: 'cd happy-dog-landing\nnpm install\nnpm run dev',
    prodUrl: 'https://happy-dog-orcin.vercel.app/'
  },
  {
    id: 'peludos-pet',
    title: 'Peludos Pet Spa',
    desc: 'Plataforma para clínica estética e banho/tosa especializado.',
    category: CATEGORIES.PETS,
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'GSAP', 'Vite'],
    challenge: 'Destacar os tratamentos estéticos e dermatológicos premium diferenciando-se de petshops tradicionais.',
    solution: 'Utilização de GSAP para revelação suave das seções, cores suaves e elegantes e um agendamento rápido de avaliação estética.',
    commands: 'cd peludos-pet\nnpm install\nnpm run dev',
    prodUrl: 'https://peludos-pet.vercel.app/'
  },
  {
    id: 'pethostel-bh-landing',
    title: 'Pet Hostel BH',
    desc: 'Hospedagem domiciliar e hotel pet humanizado em Belo Horizonte.',
    category: CATEGORIES.PETS,
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Vite', 'Lucide'],
    challenge: 'Passar o sentimento de acolhimento familiar e segurança, mostrando que o cão ficará em uma casa real e não em gaiolas.',
    solution: 'Seção de perfil do anfitrião detalhada, mapa de localização e seção de perguntas frequentes para tirar dúvidas comuns de segurança.',
    commands: 'cd pethostel-bh-landing\nnpm install\nnpm run dev',
    prodUrl: 'https://pethostel.vercel.app/'
  },
  {
    id: 'petlores',
    title: 'Petlores Alimentos',
    desc: 'Alimentação natural e brinquedos interativos selecionados sob assinatura.',
    category: CATEGORIES.PETS,
    image: 'https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'GSAP', 'Vite'],
    challenge: 'Explicar os benefícios da alimentação natural de forma didática e incentivar a adesão a planos de assinatura recorrentes.',
    solution: 'Calculadora nutricional simplificada integrada, tabela comparativa de planos de assinatura e animações GSAP de ingredientes caindo no prato.',
    commands: 'cd petlores\nnpm install\nnpm run dev',
    prodUrl: 'https://petlores.vercel.app/'
  },
  {
    id: 'recreio-dog-care',
    title: 'Recreio Dog Care',
    desc: 'Daycare premium com enriquecimento ambiental e adestramento positivo.',
    category: CATEGORIES.PETS,
    image: 'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Lucide Icons', 'Vite'],
    challenge: 'Demonstrar a importância da socialização monitorada e atividades cognitivas de daycare para a saúde mental canina.',
    solution: 'Design rico em mídias, detalhamento diário de atividades e formulário de triagem comportamental de cães para novos alunos.',
    commands: 'cd recreio-dog-care\nnpm install\nnpm run dev',
    prodUrl: 'https://recreio-dog-care.vercel.app/'
  },
  {
    id: 'lx-higienizacao',
    title: 'LX Higienização',
    desc: 'Limpeza profunda e impermeabilização profissional de estofados.',
    category: CATEGORIES.LIMPEZA,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Vite', 'PostCSS'],
    challenge: 'Combater a barreira do preço demonstrando visualmente o valor, higiene e saúde agregados com o serviço.',
    solution: 'Seção de comparação Antes e Depois interativa, explicação detalhada sobre a remoção de ácaros/fungos e formulário de orçamento ágil.',
    commands: 'cd lx-higienizacao\nnpm install\nnpm run dev',
    prodUrl: 'https://lx-higienizacao.vercel.app/'
  },
  {
    id: 'pr-clean-servicos',
    title: 'PR Clean Serviços',
    desc: 'Limpeza comercial, residencial e pós-obra especializada.',
    category: CATEGORIES.LIMPEZA,
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'PostCSS', 'Vite'],
    challenge: 'Apresentar a diversidade de serviços industriais e residenciais mantendo o design limpo e corporativo.',
    solution: 'Grid de serviços com navegação rápida, aba para orçamento comercial sob medida e seção de conformidade regulatória e seguros.',
    commands: 'cd pr-clean-servicos\nnpm install\nnpm run dev',
    prodUrl: 'https://pr-clean.vercel.app/'
  },
  {
    id: 'ralls-clean',
    title: 'Ralls Clean',
    desc: 'Higienização automotiva e residencial com extratora alemã.',
    category: CATEGORIES.LIMPEZA,
    image: 'https://images.unsplash.com/photo-1585421514738-ee3468457d5b?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'GSAP', 'Vite'],
    challenge: 'Transmitir alto nível de detalhismo técnico no tratamento de couro e higienização profunda de estofados de carros.',
    solution: 'Design em tons escuros e modernos, galeria de trabalhos recentes com rolagem lateral GSAP e garantia de serviço com ícones descritivos.',
    commands: 'cd ralls-clean\nnpm install\nnpm run dev',
    prodUrl: 'https://ralls-clean.vercel.app/'
  },
  {
    id: 'sofa-limpo',
    title: 'Sofá Limpo Express',
    desc: 'Limpeza expressa a domicílio com remoção de odores e manchas.',
    category: CATEGORIES.LIMPEZA,
    image: 'https://images.unsplash.com/photo-1603796846097-bee99e4a60c9?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Vite'],
    challenge: 'Acelerar a decisão de compra do cliente que necessita de uma limpeza urgente no sofá.',
    solution: 'Chamada de conversão direta com agendamento online integrado, garantias explícitas no Hero e preços de pacotes visíveis.',
    commands: 'cd sofa-limpo\nnpm install\nnpm run dev',
    prodUrl: 'https://sofa-limpo.vercel.app/'
  },
  {
    id: 'super.limpo',
    title: 'Super Limpo Residencial',
    desc: 'Agendamento online de diaristas e faxina pesada sob demanda.',
    category: CATEGORIES.LIMPEZA,
    image: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'Lucide Icons', 'Vite'],
    challenge: 'Facilitar a contratação recorrente ou pontual com máxima segurança de profissionais qualificados.',
    solution: 'Mecanismo de contratação passo-a-passo no site, selo de qualidade, depoimentos verificados e política clara de satisfação.',
    commands: 'cd super.limpo\nnpm install\nnpm run dev',
    prodUrl: 'https://super-limpo.vercel.app/'
  },
  {
    id: 'engeprocessos',
    title: 'Engeprocessos Consultoria',
    desc: 'Engenharia de processos industriais e aumento de produtividade.',
    category: CATEGORIES.INDUSTRIA,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'PostCSS', 'Vite'],
    challenge: 'Posicionar a consultoria como autoridade de ponta para indústrias de manufatura e alimentos.',
    solution: 'Visual sóbrio e cinza brutalista corporativo, estudos de caso com gráficos estatísticos e diagnóstico gratuito via formulário detalhado.',
    commands: 'cd engeprocessos\nnpm install\nnpm run dev',
    prodUrl: 'https://engeprocessos.vercel.app/'
  },
  {
    id: 'ra-ferro-aco',
    title: 'RA Ferro e Aço',
    desc: 'Distribuidora metalúrgica de materiais ferrosos para construção civil.',
    category: CATEGORIES.INDUSTRIA,
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600&auto=format&fit=crop',
    tags: ['React 19', 'Tailwind CSS', 'GSAP', 'Vite'],
    challenge: 'Facilitar o pedido de cotação de vergalhões e chapas de aço em grande escala por construtoras.',
    solution: 'Catálogo de materiais dinâmico, tabela de especificações de bitolas industriais e fluxo de orçamento integrado ao canal de vendas comercial.',
    commands: 'cd "RA Ferro e Aço"\nnpm install\nnpm run dev',
    prodUrl: 'https://ra-ferro-e-aco.vercel.app/'
  }
];

export default function PortfolioShowcase() {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES.ALL);
  const [selectedProject, setSelectedProject] = useState(null);
  const gridRef = useRef(null);

  const filteredProjects = selectedCategory === CATEGORIES.ALL
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  useEffect(() => {
    // Animação de transição do grid de cards quando muda o filtro
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.project-card');
      gsap.fromTo(cards,
        { scale: 0.9, opacity: 0, y: 30 },
        { scale: 1.0, opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
      );
    }
  }, [selectedCategory]);

  return (
    <section 
      id="showcase" 
      className="relative w-full py-24 md:py-32 bg-[#0D0D12] px-6 md:px-16 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Cabeçalho de Seção */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 md:mb-20">
          <div>
            <p className="font-mono-premium text-[11px] text-champagne uppercase tracking-[0.2em] font-bold mb-2">
              GALERIA DE OBRAS
            </p>
            <h2 className="font-sans-premium text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Páginas de <span className="font-serif-premium text-champagne italic font-normal">Alta Conversão</span>
            </h2>
          </div>
          
          {/* Abas de Filtros */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-obsidiana/60 p-1.5 rounded-full border border-white/5 backdrop-blur">
            {Object.values(CATEGORIES).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold font-sans-premium tracking-wider uppercase transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-champagne text-obsidiana shadow-[0_4px_12px_rgba(201,168,76,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Cards dos Projetos */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="project-card group glass-panel rounded-[2rem] overflow-hidden flex flex-col justify-between h-[450px] shadow-[0_15px_35px_rgba(0,0,0,0.4)] transition-all duration-500 hover:shadow-[0_20px_45px_rgba(201,168,76,0.1)] hover:-translate-y-1.5"
            >
              {/* Imagem do Header do Card */}
              <div className="relative h-48 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />
                {/* Overlay escuro */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidiana via-obsidiana/40 to-transparent pointer-events-none" />
                
                {/* Etiqueta de Categoria */}
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-obsidiana/80 backdrop-blur-md border border-white/5 text-[9px] font-mono-premium text-champagne font-bold tracking-wider uppercase">
                  {project.category}
                </span>
              </div>

              {/* Informações */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans-premium text-lg font-bold text-white mb-2 leading-tight group-hover:text-champagne transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-xs md:text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Tags */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-2.5 py-1 rounded bg-white/5 border border-white/5 text-[9px] font-mono-premium text-white/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Botão de Ação */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="magnetic-btn w-full py-3 rounded-full border border-champagne/20 text-champagne hover:bg-champagne hover:text-obsidiana text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Explorar Detalhes
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL DETALHADO DO PROJETO */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidiana/90 backdrop-blur-2xl px-6 py-4"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="w-full max-w-4xl bg-obsidiana/95 border border-champagne/20 rounded-[2.5rem] overflow-hidden max-h-[90vh] overflow-y-auto shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão de Fechar */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-obsidiana/80 border border-white/10 flex items-center justify-center text-white/70 hover:text-champagne transition-colors hover:scale-105"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Superior */}
            <div 
              className="h-64 md:h-80 bg-cover bg-center relative"
              style={{ backgroundImage: `url('${selectedProject.image}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-obsidiana via-obsidiana/30 to-transparent" />
              <div className="absolute bottom-6 left-6 md:left-10 text-left">
                <span className="px-3.5 py-1.5 rounded-full bg-champagne text-obsidiana text-[10px] font-mono-premium font-bold tracking-wider uppercase">
                  {selectedProject.category}
                </span>
                <h2 className="font-sans-premium text-2xl md:text-4xl font-extrabold text-white mt-3 shadow-text">
                  {selectedProject.title}
                </h2>
              </div>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6 md:p-10 text-left grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Lado Esquerdo: Descrição e Desafios */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h4 className="font-sans-premium text-xs text-champagne uppercase font-bold tracking-widest mb-2 flex items-center gap-1.5">
                    <FolderOpen className="w-3.5 h-3.5" />
                    O Desafio do Projeto
                  </h4>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-sans-premium text-xs text-champagne uppercase font-bold tracking-widest mb-2 flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5" />
                    Solução de Engenharia
                  </h4>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {/* Lado Direito: Especificações Rápidas */}
              <div className="space-y-6 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <div>
                  <h4 className="font-sans-premium text-[10px] text-white/40 uppercase font-bold tracking-widest mb-3">
                    Tecnologias Empregadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 rounded bg-white/5 border border-white/5 text-[10px] font-mono-premium text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-sans-premium text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">
                    Objetivo de Conversão
                  </h4>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Maximizar taxas de clique (CTR) e acelerar conversão final (leads/compras) por meio de interfaces focadas em CRO.
                  </p>
                </div>

                {/* Link Externo de Produção */}
                <div className="pt-4">
                  <a 
                    href={selectedProject.prodUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic-btn w-full py-3 rounded-full bg-champagne text-obsidiana hover:bg-white text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(201,168,76,0.2)] text-center font-bold"
                  >
                    Acessar Projeto
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

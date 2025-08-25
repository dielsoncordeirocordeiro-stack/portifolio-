import { useEffect, useState } from "react";
import { Mail, Github, Linkedin, Instagram, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [active, setActive] = useState("sobre");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "dielsoncod | Portfólio";
  }, []);

  const menuItems = [
    { id: "sobre", label: "Sobre" },
    { id: "projetos", label: "Projetos" },
    { id: "contato", label: "Contato" },
  ];

  const eventos = [
    {
      ano: "2023",
      titulo: "Início na programação",
      descricao: "Comecei estudando HTML, CSS e lógica de programação.",
    },
    {
      ano: "2024",
      titulo: "Primeiros projetos freelance",
      descricao: "Criei sites para pequenos usando Flask e Firebase.",
    },
    {
      ano: "2025",
      titulo: "Faculdade e APIs",
      descricao: "Estudos em Python e Node.js.",
    },
  ];

  const curiosidades = [
    {
      titulo: "🎮 Gamer",
      descricao: "Sou fã de games retrô e adoro pixel art nos tempos livres.",
    },
    {
      titulo: "🎧 Música para codar",
      descricao: "Sempre programo ouvindo lo-fi ou  Bedroom Pop.",
    },
    {
      titulo: "💡 Desenhar",
      descricao: "sou apaixonado por desenhar de forma realista.",
    },
    {
      titulo: "🌙 Dev noturno",
      descricao: "Minhas melhores ideias surgem de madrugada.",
    },
  ];

  function LightFollowCursor() {
    const [pos, setPos] = useState({ x: -200, y: -200 });

    useEffect(() => {
      const move = (e) => setPos({ x: e.clientX, y: e.clientY });
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    }, []);

    return (
      <div
        style={{
          position: "fixed",
          top: pos.y - 100,
          left: pos.x - 100,
          width: 200,
          height: 200,
          pointerEvents: "none",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(14,116,144,0.5) 0%, transparent 100%)",
          filter: "blur(60px)",
          mixBlendMode: "screen",
          transition: "top 0.05s ease-out, left 0.05s ease-out",
          zIndex: 30,
        }}
      />
    );
  }

  const LinhaDoTempo = () => {
    const [eventoAtivo, setEventoAtivo] = useState(null);

    return (
      <div className="relative py-20">
        <svg
          className="absolute top-1/2 left-0 w-full h-16 -translate-y-1/2 z-0"
          preserveAspectRatio="none"
          viewBox="0 0 100 10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,5 C20,0 40,10 60,5 C80,0 100,10 120,5"
            stroke="#06b6d4"
            strokeWidth="0.8"
            fill="none"
          />
        </svg>

        <div className="relative z-10 flex justify-around items-center flex-wrap gap-6">
          {eventos.map((evento, index) => (
            <div key={index} className="flex flex-col items-center text-center relative">
              <AnimatePresence>
                {eventoAtivo === index && (
                  <motion.div
                    key={"info" + index}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: -30 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute bottom-10 bg-gray-800 p-4 rounded shadow-lg w-56"
                  >
                    <h4 className="text-cyan-300 font-bold text-sm">{evento.titulo}</h4>
                    <p className="text-gray-300 text-xs mt-1">{evento.descricao}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setEventoAtivo(index)}
                className={`w-6 h-6 rounded-full border-4 transition duration-200 ${
                  eventoAtivo === index
                    ? "border-cyan-500 bg-cyan-500"
                    : "border-cyan-300 bg-gray-900"
                }`}
                aria-label={`Evento ${evento.ano}`}
              />
              <span className="text-sm mt-2 text-cyan-300">{evento.ano}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const FlipCards = () => {
    return (
      <>
        <style>{`
          .flip-card { perspective: 1000px; }
          .flip-card-inner { position: relative; width: 100%; height: 12rem; transition: transform 0.7s; transform-style: preserve-3d; }
          .flip-card:hover .flip-card-inner { transform: rotateY(180deg); }
          .flip-card-front, .flip-card-back { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 0.75rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; padding: 1rem; }
          .flip-card-front { background-color: #1f2937; color: #06b6d4; font-weight: 700; font-size: 1.5rem; }
          .flip-card-back { background-color: #111827; color: #d1d5db; transform: rotateY(180deg); font-size: 0.875rem; text-align: center; }
        `}</style>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {curiosidades.map((item, idx) => (
            <div key={idx} className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">{item.titulo}</div>
                <div className="flip-card-back">{item.descricao}</div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderContent = () => {
    switch (active) {
      case "sobre":
        return (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img
                src="img/sobre-mim.jpg"
                alt="Sua Foto"
                className="w-40 h-40 md:w-64 md:h-64 object-cover rounded-full shadow-lg border-4 border-cyan-400 mx-auto"
              />
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-cyan-300 mb-4">Sobre mim</h3>
                <p className="text-gray-300 mb-4 text-sm md:text-base">
                  Sou um desenvolvedor apaixonado por tecnologia, com foco em criar soluções eficientes e elegantes. Gosto de aprender novas ferramentas e enfrentar desafios tanto no front-end quanto no back-end.
                </p>
                <p className="text-gray-300 text-sm md:text-base">
                  Tenho experiência com várias linguagens e gosto de projetos com impacto real.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Desenvolvedor web em formação", description: "Atualmente estudando e praticando tecnologias como HTML, CSS, JavaScript, Flask." },
                { title: "Apaixonado por aprender", description: "Sempre buscando novos conhecimentos, seja programação, design ou interpessoais." },
                { title: "Criativo", description: "Gosto de explorar ideias diferentes e usar a criatividade." },
                { title: "Colaborativo", description: "Valorizo o trabalho em equipe, a troca de ideias e o crescimento coletivo." },
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition">
                  <h4 className="text-lg md:text-xl font-semibold text-cyan-300">{item.title}</h4>
                  <p className="text-gray-400 text-xs md:text-sm mt-1">{item.description}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-lg md:text-xl font-semibold text-cyan-300 mb-4">📅 Minha trajetória:</h4>
              <LinhaDoTempo />
            </div>

            <div className="text-center">
              <blockquote className="italic text-gray-400 text-base md:text-lg">
                “O essencial no código é invisível aos olhos, mas sentido na experiência do usuário.”
              </blockquote>
            </div>

            <div>
              <h4 className="text-lg md:text-xl font-semibold text-cyan-300 mb-2">🎯 Curiosidades sobre mim:</h4>
              <FlipCards />
            </div>
          </div>
        );

        case "projetos":
          const projetos = [
            { 
              id: 1, 
              titulo: "Visibilidade aos Invisíveis", 
              descricao: "Aplicação web desenvolvida em React para dar visibilidade às pessoas em situação de rua e apoiar o projeto Consultório na Rua, apresentando informações de forma organizada e acessível, ajudando a conscientizar a sociedade sobre a realidade dessas pessoas.", 
              imagem: "img/foto.jpg", 
              link: "https://projeto-integrador-weld.vercel.app/" 
            },
            { 
              id: 2, 
              titulo: "Em desenvolvimento", 
              descricao: "Projeto em construção.", 
              imagem: "img/em-construcao.jpg", // imagem padrão para projetos em espera
              link: "#" // link vazio ou '#' para não abrir nada
            },
            { 
              id: 3, 
              titulo: "Em desenvolvimento", 
              descricao: "Projeto em construção.", 
              imagem: "img/em-construcao.jpg", 
              link: "#" 
            },
          ];
          
        
          return (
            <>
              <h3 className="text-2xl md:text-3xl font-bold text-cyan-300 mb-6">Projetos</h3>
              <h4 className="text-lg md:text-xl font-semibold text-gray-200 mb-2">Tecnologias que conheço:</h4>
              <div className="flex flex-wrap gap-2 md:gap-4 mb-10">
                {["HTML", "CSS", "JavaScript", "React", "Node.js", "Python"].map((tech) => (
                  <span key={tech} className="bg-cyan-800 text-white px-3 md:px-4 py-1 md:py-2 rounded-full shadow hover:bg-cyan-700 transition text-sm md:text-base">
                    {tech}
                  </span>
                ))}
              </div>
        
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {projetos.map((projeto) => (
                  <a
                    key={projeto.id}
                    href={projeto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition"
                  >
                    <img src={projeto.imagem} alt={projeto.titulo} className="w-full h-32 md:h-40 object-cover" />
                    <div className="p-4">
                      <h4 className="text-lg md:text-xl font-bold text-white mb-2">{projeto.titulo}</h4>
                      <p className="text-gray-400 text-xs md:text-sm">{projeto.descricao}</p>
                    </div>
                  </a>
                ))}
              </div>
            </>
          );
        
      case "contato":
        return (
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-cyan-300">Contato</h3>
            <p className="text-gray-300 text-sm md:text-base">Você pode falar comigo por aqui:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <a href="mailto:seuemail@email.com" className="flex flex-col items-center hover:text-cyan-400 transition">
                <Mail className="w-6 h-6 mb-1" />
                <span className="text-xs md:text-sm">Email</span>
              </a>
              <a href="https://github.com/seuusuario" target="_blank" rel="noreferrer" className="flex flex-col items-center hover:text-cyan-400 transition">
                <Github className="w-6 h-6 mb-1" />
                <span className="text-xs md:text-sm">GitHub</span>
              </a>
              <a href="https://linkedin.com/in/seuusuario" target="_blank" rel="noreferrer" className="flex flex-col items-center hover:text-cyan-400 transition">
                <Linkedin className="w-6 h-6 mb-1" />
                <span className="text-xs md:text-sm">LinkedIn</span>
              </a>
              <a href="https://instagram.com/seuusuario" target="_blank" rel="noreferrer" className="flex flex-col items-center hover:text-cyan-400 transition">
                <Instagram className="w-6 h-6 mb-1" />
                <span className="text-xs md:text-sm">Instagram</span>
              </a>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-white font-sans relative overflow-hidden">
      <LightFollowCursor />

      {/* Topbar (mobile) */}
      <header className="md:hidden fixed top-0 inset-x-0 h-14 bg-gray-900/95 backdrop-blur border-b border-white/10 z-40 flex items-center justify-between px-4">
        <h1 className="text-xl font-bold text-cyan-400">dielsoncod</h1>
        <button
          onClick={() => setMenuOpen((s) => !s)}
          aria-label="Abrir/fechar menu"
          className="p-2 rounded-lg border border-white/10 hover:bg-white/5"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Overlay (mobile) */}
      {menuOpen && (
        <button
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Aside: desktop igual ao original; mobile vira drawer */}
      <aside
        className={`bg-gray-800 flex flex-col p-6 space-y-6 shadow-lg z-50
        fixed inset-y-0 left-0 w-72 transform transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        md:static md:translate-x-0 md:w-72`}
      >
        <h1 className="text-3xl font-bold text-cyan-400 mb-8 text-center">dielsoncod</h1>
        {menuItems.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => {
              setActive(id);
              setMenuOpen(false); // fecha no mobile ao clicar
            }}
            className={`text-lg font-semibold text-cyan-300 text-left px-2 py-2 rounded-md transition-colors duration-300 focus:outline-none hover:text-cyan-100 ${
              active === id ? "text-cyan-100 font-bold" : ""
            }`}
          >
            {label}
          </button>
        ))}
      </aside>

      {/* Main: adiciona padding-top no mobile por causa da topbar fixa */}
      <main className="flex-1 p-4 md:p-10 overflow-auto z-10 pt-16 md:pt-0">
        {renderContent()}
      </main>
    </div>
  );
}

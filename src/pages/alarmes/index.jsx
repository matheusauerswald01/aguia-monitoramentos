import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button.jsx";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import bannerImage from "../../assets/banner_monitoramento.jpeg";
import "../../App.css";

export function Alarmes() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    // Navega de volta para a home e depois faz scroll
    navigate("/", { replace: true });

    // Aguarda a navegação e então faz o scroll
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsMenuOpen(false);
      }
    }, 100);
  };

  // Intersection Observer para animações de scroll - igual à página principal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Adiciona a classe visible diretamente no DOM para melhor performance
            entry.target.classList.add("visible");
            // Para de observar o elemento após aparecer
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    // Usar setTimeout para garantir que o DOM esteja renderizado
    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll(
        ".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale"
      );
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      {/* Header/Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          true ? "bg-black/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/logo.webp"
                alt="Águia Monitoramentos Logo"
                className="h-15 w-auto hover-elevate transition-transform duration-300"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-white hover:text-red-600 transition-colors font-medium hover-underline"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-white hover:text-red-600 transition-colors font-medium hover-underline"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-white hover:text-red-600 transition-colors font-medium hover-underline"
              >
                Sobre Nós
              </button>
              <button
                onClick={() => scrollToSection("depoimentos")}
                className="text-white hover:text-red-600 transition-colors font-medium hover-underline"
              >
                Depoimentos
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-white hover:text-red-600 transition-colors font-medium hover-underline"
              >
                Contato
              </button>
              <Button
                onClick={() =>
                  window.open(
                    "https://wa.me/5567999175636?text=Olá! Gostaria de solicitar um orçamento gratuito para serviços de segurança eletrônica.",
                    "_blank"
                  )
                }
                className="bg-red-600 hover:bg-red-700 ripple-effect shine-effect"
              >
                🛡️ Solicite um Orçamento Gratuito
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200 slide-in-left">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("inicio")}
                  className="text-white hover:text-red-600 transition-colors font-medium text-left hover-underline"
                >
                  Início
                </button>
                <button
                  onClick={() => scrollToSection("servicos")}
                  className="text-white hover:text-red-600 transition-colors font-medium text-left hover-underline"
                >
                  Serviços
                </button>
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="text-white hover:text-red-600 transition-colors font-medium text-left hover-underline"
                >
                  Sobre Nós
                </button>
                <button
                  onClick={() => scrollToSection("depoimentos")}
                  className="text-white hover:text-red-600 transition-colors font-medium text-left hover-underline"
                >
                  Depoimentos
                </button>
                <button
                  onClick={() => scrollToSection("contato")}
                  className="text-white hover:text-red-600 transition-colors font-medium text-left hover-underline"
                >
                  Contato
                </button>
                <Button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5567999175636?text=Olá! Gostaria de solicitar um orçamento gratuito para serviços de segurança eletrônica.",
                      "_blank"
                    )
                  }
                  className="bg-red-600 hover:bg-red-700 w-full mt-4 ripple-effect"
                >
                  🛡️ Solicite um Orçamento Gratuito
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Banner */}
      <div className="pt-20 relative">
        <div className="relative overflow-hidden min-h-[600px]">
          <img
            src={bannerImage}
            alt="Banner de Monitoramento e Alarmes"
            className="w-full h-full min-h-[600px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30"></div>

          {/* Elementos decorativos animados */}
          <div className="absolute top-20 right-20 w-32 h-32 bg-red-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-100"></div>

          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold inline-block mb-6 slide-in-left badge-pulse">
                  ⭐ Líder em Segurança Eletrônica
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight slide-in-left">
                  Sistemas de Alarme
                  <span className="block text-red-400 text-glow mt-2">
                    Profissionais
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed slide-in-left delay-200 max-w-2xl">
                  Tecnologia avançada, monitoramento 24h e instalação
                  especializada para máxima proteção da sua propriedade.
                </p>

                {/* Features rápidas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 slide-in-left delay-300">
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🔒</span>
                    </div>
                    <span className="text-white font-semibold text-sm">
                      Proteção 24/7
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">📱</span>
                    </div>
                    <span className="text-white font-semibold text-sm">
                      App Mobile
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">⚡</span>
                    </div>
                    <span className="text-white font-semibold text-sm">
                      Instalação Rápida
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 slide-in-left delay-400">
                  <Button
                    onClick={() =>
                      window.open(
                        "https://wa.me/5567999175636?text=Olá! Gostaria de solicitar um orçamento para sistemas de alarme.",
                        "_blank"
                      )
                    }
                    className="bg-red-600 hover:bg-red-700 text-lg px-10 py-6 w-full sm:w-auto ripple-effect shine-effect text-white font-bold shadow-2xl hover:shadow-red-600/50 transition-all"
                  >
                    🛡️ Solicitar Orçamento Grátis
                  </Button>
                  <Button
                    onClick={() => scrollToSection("servicos")}
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-lg px-10 py-6 w-full sm:w-auto hover-elevate font-semibold backdrop-blur-sm"
                  >
                    Ver Serviços →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seção de Introdução */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center mb-16">
            <div className="inline-flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-6 badge-pulse">
              🛡️ Segurança Eletrônica Profissional
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight zoom-in-elegant">
              Tecnologia Avançada para
              <span className="block text-red-600">Proteção Total</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed zoom-in-elegant delay-200">
              Sistemas de alarme com monitoramento 24 horas, tecnologia GSM/GPRS
              e instalação profissional para residências e empresas.
            </p>
          </div>

          {/* Estatísticas com fundo visual */}
          <div className="relative rounded-3xl overflow-hidden mb-16">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 opacity-95"></div>
            <img
              src="https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&auto=format&fit=crop"
              alt="Tecnologia de segurança"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-8 py-16 px-8">
              <div className="text-center zoom-in-elegant delay-100">
                <div className="text-5xl font-bold text-white mb-3 count-animation">
                  24h
                </div>
                <div className="text-gray-300 font-medium text-lg">
                  Monitoramento Contínuo
                </div>
                <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
              </div>
              <div className="text-center zoom-in-elegant delay-200">
                <div className="text-5xl font-bold text-white mb-3 count-animation delay-100">
                  1000+
                </div>
                <div className="text-gray-300 font-medium text-lg">
                  Clientes Satisfeitos
                </div>
                <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
              </div>
              <div className="text-center zoom-in-elegant delay-300">
                <div className="text-5xl font-bold text-white mb-3 count-animation delay-200">
                  10+
                </div>
                <div className="text-gray-300 font-medium text-lg">
                  Anos de Experiência
                </div>
                <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Galeria de Tecnologias */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 scroll-reveal">
            <div className="relative rounded-2xl overflow-hidden group hover-elevate">
              <img
                src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&auto=format&fit=crop"
                alt="Central de alarme"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold text-sm">
                  Central de Alarme
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group hover-elevate">
              <img
                src="https://images.unsplash.com/photo-1504890001746-a9a68eda46e2?w=400&auto=format&fit=crop"
                alt="Sensores inteligentes"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold text-sm">
                  Sensores Inteligentes
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group hover-elevate">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&auto=format&fit=crop"
                alt="Controle via app"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold text-sm">
                  Controle via App
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group hover-elevate">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&auto=format&fit=crop"
                alt="Tecnologia GSM"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold text-sm">
                  Tecnologia GSM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Serviços */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center mb-16">
            <div className="inline-flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🔒 Nossos Serviços
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Soluções Personalizadas para
              <span className="block text-red-600">Cada Necessidade</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Segurança Residencial */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 transition-all duration-300 scroll-reveal-scale group hover-elevate">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop"
                  alt="Casa segura"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center float-animation">
                      <span className="text-3xl">🏠</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Segurança Residencial
                      </h3>
                      <p className="text-red-400 font-semibold">
                        Tranquilidade para sua família
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Sensores de movimento e abertura de portas/janelas
                    </p>
                  </div>
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Comunicação sem fio e tecnologia GSM/GPRS
                    </p>
                  </div>
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Monitoramento 24h com resposta imediata
                    </p>
                  </div>
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Controle via aplicativo móvel
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Segurança Empresarial */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 transition-all duration-300 scroll-reveal-scale group hover-elevate">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop"
                  alt="Edifício comercial"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center float-animation delay-100">
                      <span className="text-3xl">🏢</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Segurança Empresarial
                      </h3>
                      <p className="text-red-400 font-semibold">
                        Proteção estratégica para negócios
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Projetos personalizados para cada tipo de negócio
                    </p>
                  </div>
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Controle de acesso e detecção de intrusão
                    </p>
                  </div>
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Monitoramento em tempo real com relatórios
                    </p>
                  </div>
                  <div className="flex items-start space-x-3 group/item hover:translate-x-2 transition-transform">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 pulse-soft"></div>
                    <p className="text-gray-600">
                      Soluções para comércios, escritórios e indústrias
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Visual - Processo de Instalação */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center mb-16">
            <div className="inline-flex items-center bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6 badge-pulse">
              👷 Instalação Profissional
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight zoom-in-elegant">
              Equipe Especializada
              <span className="block text-red-600">Do Projeto à Ativação</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 scroll-reveal">
            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden h-80">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop"
                  alt="Planejamento técnico"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 font-bold text-xl">
                    1
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2">
                    Planejamento
                  </h3>
                  <p className="text-gray-200">
                    Análise detalhada do local e dimensionamento do sistema
                  </p>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden h-80">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop"
                  alt="Instalação de equipamentos"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 font-bold text-xl">
                    2
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2">
                    Instalação
                  </h3>
                  <p className="text-gray-200">
                    Montagem profissional com equipamentos de última geração
                  </p>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden h-80">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop"
                  alt="Testes e ativação"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 font-bold text-xl">
                    3
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2">
                    Ativação
                  </h3>
                  <p className="text-gray-200">
                    Testes completos e treinamento para uso do sistema
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Benefícios */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center mb-16">
            <div className="inline-flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              ⚙️ Nossos Diferenciais
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Por que escolher a
              <span className="block text-red-600">Águia Monitoramentos?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="scroll-reveal bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 text-center hover-elevate zoom-in-elegant delay-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-soft">
                <span className="text-2xl text-white">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Monitoramento 24h
              </h3>
              <p className="text-gray-600">
                Comunicação constante com nossa central de segurança, garantindo
                proteção total.
              </p>
            </div>

            <div className="scroll-reveal bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 text-center hover-elevate zoom-in-elegant delay-200">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-soft">
                <span className="text-2xl text-white">📡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Tecnologia GSM/GPRS
              </h3>
              <p className="text-gray-600">
                Conexão sem fios, estável e independente de linha telefônica.
              </p>
            </div>

            <div className="scroll-reveal bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 text-center hover-elevate zoom-in-elegant delay-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-soft">
                <span className="text-2xl text-white">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Alertas Instantâneos
              </h3>
              <p className="text-gray-600">
                Notificações em tempo real para garantir resposta imediata às
                situações.
              </p>
            </div>

            <div className="scroll-reveal bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 text-center hover-elevate zoom-in-elegant delay-400">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-soft">
                <span className="text-2xl text-white">🔧</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Testes Automáticos
              </h3>
              <p className="text-gray-600">
                Verificações periódicas automáticas para manter o funcionamento
                perfeito.
              </p>
            </div>

            <div className="scroll-reveal bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 text-center md:col-span-2 lg:col-span-1 hover-elevate zoom-in-elegant delay-500">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-soft">
                <span className="text-2xl text-white">👨‍🔧</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Instalação Profissional
              </h3>
              <p className="text-gray-600">
                Equipe técnica certificada com suporte completo e garantia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Dica de Segurança */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 rounded-2xl p-8 hover-elevate border-pulse">
            <div className="flex items-start">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0 pulse-soft">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 zoom-in-elegant">
                  💡 Dica de Segurança Importante
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4 zoom-in-elegant delay-100">
                  Para garantir o funcionamento contínuo do sistema,
                  recomendamos o uso de nobreak. Ele mantém o alarme ativo mesmo
                  em caso de queda de energia e protege os equipamentos contra
                  variações de voltagem.
                </p>
                <div className="bg-white/50 rounded-lg p-4 zoom-in-elegant delay-200">
                  <p className="text-sm text-gray-600 font-medium">
                    ⚠️ <strong>Importante:</strong> Um nobreak garante que seu
                    sistema de alarme continue funcionando mesmo durante quedas
                    de energia, mantendo sua propriedade sempre protegida.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Trabalhos */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center mb-16">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 badge-pulse border border-white/20">
              📸 Nossos Trabalhos
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight zoom-in-elegant">
              Projetos Realizados
              <span className="block text-red-400">Com Excelência</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Veja alguns dos nossos sistemas de alarme instalados em
              residências e empresas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 scroll-reveal">
            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop"
                alt="Instalação residencial"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Casa Moderna</p>
                <p className="text-gray-300 text-sm">Sistema completo</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&auto=format&fit=crop"
                alt="Sensor de movimento"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Sensores Smart</p>
                <p className="text-gray-300 text-sm">Tecnologia avançada</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1614064745033-f0914813ee7c?w=400&auto=format&fit=crop"
                alt="Central de alarme"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Central WiFi</p>
                <p className="text-gray-300 text-sm">Controle remoto</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?w=400&auto=format&fit=crop"
                alt="Edifício protegido"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Prédio Comercial</p>
                <p className="text-gray-300 text-sm">Segurança total</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1628744448839-00f42f3c2b4d?w=400&auto=format&fit=crop"
                alt="Painel de controle"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Painel Tátil</p>
                <p className="text-gray-300 text-sm">Fácil operação</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=400&auto=format&fit=crop"
                alt="Sensor de porta"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Sensores Discretos</p>
                <p className="text-gray-300 text-sm">Design moderno</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&auto=format&fit=crop"
                alt="App de controle"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">App Mobile</p>
                <p className="text-gray-300 text-sm">Controle total</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group hover-elevate h-64">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400&auto=format&fit=crop"
                alt="Instalação profissional"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">Equipe Técnica</p>
                <p className="text-gray-300 text-sm">Instalação rápida</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Conclusão */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-800 text-white gradient-animated">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight zoom-in-elegant">
              🛡️ Águia Monitoramentos
              <span className="block text-red-100">
                Tecnologia, Confiabilidade e Cuidado
              </span>
            </h2>
            <p className="text-xl text-red-100 mb-8 leading-relaxed zoom-in-elegant delay-200">
              Mais de 10 anos protegendo lares e empresas com soluções modernas
              e personalizadas em segurança eletrônica.
            </p>
            <p className="text-lg text-red-200 font-medium mb-12 zoom-in-elegant delay-300">
              Confie em quem entende de monitoramento e trabalha todos os dias
              para manter você seguro.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center zoom-in-elegant delay-400">
              <Button
                onClick={() =>
                  window.open(
                    "https://wa.me/5567999175636?text=Olá! Gostaria de solicitar um orçamento para sistemas de alarme.",
                    "_blank"
                  )
                }
                className="bg-white text-red-600 hover:bg-gray-100 text-lg px-8 py-3 w-full sm:w-auto ripple-effect shine-effect hover-elevate"
              >
                🛡️ Solicitar Orçamento Agora
              </Button>
              <Button
                onClick={() =>
                  window.open(
                    "https://wa.me/5567999175636?text=Olá! Gostaria de falar com um especialista em alarmes.",
                    "_blank"
                  )
                }
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 text-lg px-8 py-3 w-full sm:w-auto hover-elevate"
              >
                📞 Falar com Especialista
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Contato */}
    </div>
  );
}

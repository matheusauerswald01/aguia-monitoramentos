import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button.jsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Users,
  Award,
  Star,
  Menu,
  X,
  ChevronRight,
  AlertCircle,
  Facebook,
  Instagram,
  MessageCircle,
} from "lucide-react";
import "./App.css";
import { useNavigate } from "react-router-dom";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const navigate = useNavigate();

  const dynamicWords = [
    "entende de segurança",
    "tem experiência",
    "oferece confiança",
    "garante proteção",
    "monitora 24h",
  ];

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % dynamicWords.length);
    }, 3000); // Muda a palavra a cada 3 segundos

    return () => clearInterval(interval);
  }, [dynamicWords.length]);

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

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      {/* Header/Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src="/logo.webp"
                alt="Águia Monitoramentos Logo"
                className="h-15 w-auto hover-elevate transition-transform duration-300 cursor-pointer"
                onClick={() => scrollToSection("inicio")}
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
              className="md:hidden text-white hover-elevate"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 slide-in-left bg-black/50 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <button
                onClick={() => scrollToSection("inicio")}
                className="block w-full text-left text-white hover:text-red-400 transition-colors font-medium hover-underline"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="block w-full text-left text-white hover:text-red-400 transition-colors font-medium hover-underline"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="block w-full text-left text-white hover:text-red-400 transition-colors font-medium hover-underline"
              >
                Sobre Nós
              </button>
              <button
                onClick={() => scrollToSection("depoimentos")}
                className="block w-full text-left text-white hover:text-red-400 transition-colors font-medium hover-underline"
              >
                Depoimentos
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="block w-full text-left text-white hover:text-red-400 transition-colors font-medium hover-underline"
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
                className="w-full bg-red-600 hover:bg-red-700 ripple-effect"
              >
                🛡️ Solicite um Orçamento Gratuito
              </Button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative overflow-hidden">
        {/* Background com imagem */}
        <div className="absolute inset-0 min-h-[700px]">
          <img
            src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1920&auto=format&fit=crop"
            alt="Sistema de segurança"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/60"></div>
        </div>

        {/* Elementos decorativos */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-red-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-100"></div>

        <div className="container mx-auto px-4 relative z-10 pt-32 pb-16">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-red-600 backdrop-blur-sm rounded-full px-6 py-3 mb-6 slide-in-left badge-pulse">
              <img
                src="/logo.webp"
                alt="Águia Monitoramentos Icon"
                className="h-5 w-auto"
              />
              <span className="text-sm font-bold text-white">
                ⭐ Monitoramento 24 Horas
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight break-keep text-white slide-in-left">
              Proteja o que mais importa com quem{" "}
              <span
                className="text-red-400 dynamic-text text-glow"
                key={currentWordIndex}
              >
                {dynamicWords[currentWordIndex]}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto slide-in-left delay-200">
              Mais de 1.000 pessoas já confiam na Águia Monitoramentos para
              proteger suas casas e empresas. E você, vai esperar o susto
              acontecer?
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 slide-in-left delay-300">
              <Button
                onClick={() =>
                  window.open(
                    "https://wa.me/5567999175636?text=Olá! Gostaria de solicitar um orçamento gratuito para serviços de segurança eletrônica.",
                    "_blank"
                  )
                }
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-base md:text-lg px-8 py-6 ripple-effect shine-effect shadow-2xl hover:shadow-red-600/50 transition-all font-bold"
              >
                🛡️ Solicite seu Orçamento Gratuito
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={() => scrollToSection("servicos")}
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-gray-900 text-base md:text-lg px-8 py-6 hover-elevate font-semibold"
              >
                Ver Soluções de Segurança →
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 slide-in-left delay-400">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover-elevate transition-all shadow-lg">
                <div className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 float-animation shadow-lg">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <p className="text-4xl font-bold text-white mb-2 count-animation drop-shadow-lg">
                  +1.000
                </p>
                <p className="text-white text-base font-semibold drop-shadow-md">
                  Clientes Protegidos
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover-elevate transition-all shadow-lg">
                <div className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 float-animation delay-100 shadow-lg">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <p className="text-4xl font-bold text-white mb-2 count-animation delay-100 drop-shadow-lg">
                  +10
                </p>
                <p className="text-white text-base font-semibold drop-shadow-md">
                  Anos de Experiência
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover-elevate transition-all shadow-lg">
                <div className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 float-animation delay-200 shadow-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <p className="text-4xl font-bold text-white mb-2 count-animation delay-200 drop-shadow-lg">
                  24/7
                </p>
                <p className="text-white text-base font-semibold drop-shadow-md">
                  Monitoramento Contínuo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Benefícios Rápidos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher a
              <span className="block text-red-600">Águia Monitoramentos?</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="text-center scroll-reveal-scale">
              <div className="bg-red-100 border-2 border-red-200 rounded-2xl p-6 hover-elevate transition-all group cursor-pointer shadow-md hover:shadow-lg">
                <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform">
                  🔒
                </div>
                <h3 className="font-bold text-gray-900 text-sm md:text-base">
                  Proteção Total
                </h3>
                <p className="text-gray-600 text-xs mt-1">Segurança completa</p>
              </div>
            </div>
            <div className="text-center scroll-reveal-scale">
              <div className="bg-blue-100 border-2 border-blue-200 rounded-2xl p-6 hover-elevate transition-all group cursor-pointer shadow-md hover:shadow-lg">
                <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform">
                  📱
                </div>
                <h3 className="font-bold text-gray-900 text-sm md:text-base">
                  App Mobile
                </h3>
                <p className="text-gray-600 text-xs mt-1">Controle remoto</p>
              </div>
            </div>
            <div className="text-center scroll-reveal-scale">
              <div className="bg-green-100 border-2 border-green-200 rounded-2xl p-6 hover-elevate transition-all group cursor-pointer shadow-md hover:shadow-lg">
                <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform">
                  ⚡
                </div>
                <h3 className="font-bold text-gray-900 text-sm md:text-base">
                  Resposta Rápida
                </h3>
                <p className="text-gray-600 text-xs mt-1">Emergências</p>
              </div>
            </div>
            <div className="text-center scroll-reveal-scale">
              <div className="bg-purple-100 border-2 border-purple-200 rounded-2xl p-6 hover-elevate transition-all group cursor-pointer shadow-md hover:shadow-lg">
                <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform">
                  🛡️
                </div>
                <h3 className="font-bold text-gray-900 text-sm md:text-base">
                  Garantia Total
                </h3>
                <p className="text-gray-600 text-xs mt-1">Suporte completo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="servicos"
        className="py-20 px-4 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal" id="servicos-header">
            <div className="inline-flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 badge-pulse">
              ⚡ Nossos Serviços
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Soluções Completas em
              <span className="block text-red-600">Segurança Eletrônica</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnologia, confiabilidade e equipe especializada para sua
              tranquilidade completa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 scroll-reveal-scale group hover-elevate"
              id="card-alarme"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop"
                  alt="Sistema de Alarme"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-600 rounded-2xl w-14 h-14 flex items-center justify-center mb-3 float-animation">
                    <img
                      src="/logo.webp"
                      alt="Sistema de Alarme Icon"
                      className="h-7 w-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Sistema de Alarme
                  </h3>
                  <p className="text-gray-200 text-sm mt-1">
                    Detecção inteligente com resposta imediata
                  </p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Sensores de movimento e abertura</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Central de monitoramento 24h</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Aplicativo de controle remoto</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Acionamento imediato da polícia</span>
                  </li>
                </ul>
                <Button
                  onClick={() => navigate("/alarmes")}
                  className="w-full bg-red-600 hover:bg-red-700 ripple-effect"
                >
                  Saiba Mais →
                </Button>
              </div>
            </div>

            <div
              className="bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 scroll-reveal-scale group hover-elevate"
              id="card-cftv"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&auto=format&fit=crop"
                  alt="CFTV Câmeras"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-600 rounded-2xl w-14 h-14 flex items-center justify-center mb-3 float-animation delay-100">
                    <img
                      src="/logo.webp"
                      alt="CFTV Icon"
                      className="h-7 w-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    CFTV | Câmeras
                  </h3>
                  <p className="text-gray-200 text-sm mt-1">
                    Imagens nítidas e gravação em nuvem
                  </p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Câmeras IP Full HD</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Visão noturna infravermelha</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Acesso via smartphone</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Armazenamento seguro em nuvem</span>
                  </li>
                </ul>
                <Button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5567999175636?text=Olá! Gostaria de saber mais sobre nossos serviços de segurança eletrônica.",
                      "_blank"
                    )
                  }
                  className="w-full bg-red-600 hover:bg-red-700 ripple-effect"
                >
                  Saiba Mais →
                </Button>
              </div>
            </div>

            <div
              className="bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 scroll-reveal-scale group hover-elevate"
              id="card-controle"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&auto=format&fit=crop"
                  alt="Controle de Acesso"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-red-600 rounded-2xl w-14 h-14 flex items-center justify-center mb-3 float-animation delay-200">
                    <img
                      src="/logo.webp"
                      alt="Controle de Acesso Icon"
                      className="h-7 w-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Controle de Acesso
                  </h3>
                  <p className="text-gray-200 text-sm mt-1">
                    Tecnologia e praticidade avançada
                  </p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Biometria e reconhecimento facial</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Cartões RFID</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Registro detalhado de entradas e saídas</span>
                  </li>
                  <li className="flex items-start group/item hover:translate-x-2 transition-transform">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0 pulse-soft" />
                    <span>Integração com sistemas existentes</span>
                  </li>
                </ul>
                <Button
                  onClick={() =>
                    window.open(
                      "https://wa.me/5567999175636?text=Olá! Gostaria de saber mais sobre nossos serviços de segurança eletrônica.",
                      "_blank"
                    )
                  }
                  className="w-full bg-red-600 hover:bg-red-700 ripple-effect"
                >
                  Saiba Mais →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal-left" id="sobre-texto">
              <p className="text-red-600 font-semibold mb-2 uppercase tracking-wide">
                Sobre Nós
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Há mais de 10 anos protegendo o que é mais importante para você
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Na Águia Monitoramentos, cada cliente é tratado como prioridade.
                Somos especialistas em soluções de segurança eletrônica e
                oferecemos monitoramento 24 horas com tecnologia IP de última
                geração.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Nossa equipe é altamente treinada para agir com rapidez em
                situações de emergência, garantindo que sua família, residência
                ou empresa estejam sempre protegidas.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start group hover:translate-x-2 transition-transform">
                  <CheckCircle className="h-6 w-6 text-red-600 mr-2 mt-1 flex-shrink-0 pulse-soft" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      🧠 Equipe Especializada e Certificada
                    </p>
                  </div>
                </div>
                <div className="flex items-start group hover:translate-x-2 transition-transform">
                  <CheckCircle className="h-6 w-6 text-red-600 mr-2 mt-1 flex-shrink-0 pulse-soft" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      ⚙️ Tecnologia de Ponta
                    </p>
                  </div>
                </div>
                <div className="flex items-start group hover:translate-x-2 transition-transform">
                  <CheckCircle className="h-6 w-6 text-red-600 mr-2 mt-1 flex-shrink-0 pulse-soft" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      📞 Suporte 24/7
                    </p>
                  </div>
                </div>
                <div className="flex items-start group hover:translate-x-2 transition-transform">
                  <CheckCircle className="h-6 w-6 text-red-600 mr-2 mt-1 flex-shrink-0 pulse-soft" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      🎯 Projetos Personalizados
                    </p>
                  </div>
                </div>
              </div>
              <Button
                onClick={() =>
                  window.open(
                    "https://wa.me/5567999175636?text=Olá! Gostaria de entrar em contato para saber mais sobre a Águia Monitoramentos.",
                    "_blank"
                  )
                }
                size="lg"
                className="bg-red-600 hover:bg-red-700 ripple-effect shine-effect"
              >
                Entre em Contato
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div
              className="relative scroll-reveal-right space-y-6"
              id="sobre-card"
            >
              {/* Galeria de imagens */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden h-48 hover-elevate group">
                  <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&auto=format&fit=crop"
                    alt="Casa protegida"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">Residências</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden h-48 hover-elevate group">
                  <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop"
                    alt="Empresas protegidas"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">Empresas</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-8 text-white shadow-2xl hover-elevate gradient-animated">
                <AlertCircle className="h-12 w-12 mb-4 float-animation" />
                <h3 className="text-2xl font-bold mb-4">
                  Por que escolher a Águia Monitoramentos?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start group hover:translate-x-2 transition-transform">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1 pulse-soft">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <span>+1.000 clientes satisfeitos</span>
                  </li>
                  <li className="flex items-start group hover:translate-x-2 transition-transform">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1 pulse-soft">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <span>Atendimento rápido em emergências</span>
                  </li>
                  <li className="flex items-start group hover:translate-x-2 transition-transform">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1 pulse-soft">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <span>Integração com órgãos de segurança pública</span>
                  </li>
                  <li className="flex items-start group hover:translate-x-2 transition-transform">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1 pulse-soft">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <span>
                      Consultoria gratuita e orçamento sem compromisso
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="depoimentos"
        className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="container mx-auto">
          <div
            className="text-center mb-16 scroll-reveal"
            id="depoimentos-header"
          >
            <div className="inline-flex items-center bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 badge-pulse">
              ⭐ Depoimentos
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              O que nossos clientes
              <span className="block text-red-600">dizem sobre nós</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Confiança e tranquilidade: é isso que entregamos todos os dias.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              className="hover:shadow-xl transition-shadow duration-300 scroll-reveal"
              id="depoimento-1"
            >
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-red-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "Excelente serviço! A equipe instalou um sistema completo de
                  CFTV e agora me sinto 100% seguro."
                </p>
                <div className="flex items-center">
                  <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mr-3">
                    <span className="text-red-600 font-bold text-lg">🗣️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">João Martins</p>
                    <p className="text-sm text-gray-600">Residencial</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl transition-shadow duration-300 scroll-reveal"
              id="depoimento-2"
            >
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-red-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "Atendimento impecável e tecnologia de ponta. Meu alarme
                  funciona perfeitamente."
                </p>
                <div className="flex items-center">
                  <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mr-3">
                    <span className="text-red-600 font-bold text-lg">🗣️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Maria Silva</p>
                    <p className="text-sm text-gray-600">Empresária</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl transition-shadow duration-300 scroll-reveal"
              id="depoimento-3"
            >
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-red-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "Controle de acesso eficiente e suporte incrível. Superou
                  minhas expectativas!"
                </p>
                <div className="flex items-center">
                  <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mr-3">
                    <span className="text-red-600 font-bold text-lg">🗣️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      Carlos Almeida
                    </p>
                    <p className="text-sm text-gray-600">Comercial</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 scroll-reveal" id="faq-header">
            <div className="inline-flex items-center bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 badge-pulse">
              ❓ Perguntas Frequentes
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Tire Suas Dúvidas sobre
              <span className="block text-red-600">Segurança Eletrônica</span>
            </h2>
          </div>

          <div className="space-y-4">
            <Card className="scroll-reveal" id="faq-1">
              <CardHeader>
                <CardTitle className="text-xl">
                  Como funciona o monitoramento 24h?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  👉 Nossa central opera todos os dias, sem interrupção. Assim
                  que um alarme é acionado, verificamos a situação e, se
                  necessário, acionamos as autoridades imediatamente.
                </p>
              </CardContent>
            </Card>

            <Card className="scroll-reveal" id="faq-2">
              <CardHeader>
                <CardTitle className="text-xl">
                  Qual o prazo de instalação?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  👉 Residências: 1 a 2 dias úteis. Empresas: 3 a 5 dias úteis,
                  conforme o projeto.
                </p>
              </CardContent>
            </Card>

            <Card className="scroll-reveal" id="faq-3">
              <CardHeader>
                <CardTitle className="text-xl">
                  Os equipamentos têm garantia?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  👉 Sim, com garantia do fabricante e suporte técnico contínuo
                  da Águia Monitoramentos.
                </p>
              </CardContent>
            </Card>

            <Card className="scroll-reveal" id="faq-4">
              <CardHeader>
                <CardTitle className="text-xl">
                  Posso acessar as câmeras remotamente?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  👉 Claro! Acesse em tempo real pelo app no seu celular, tablet
                  ou computador — de onde estiver.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal" id="contato-header">
            <div className="inline-flex items-center bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 badge-pulse">
              📞 Entre em Contato
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Solicite um Orçamento
              <span className="block text-red-600">Gratuito Agora</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Fale com nossa equipe e receba uma proposta personalizada em
              minutos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="scroll-reveal-left" id="contato-form">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Envie sua Mensagem</CardTitle>
                  <CardDescription>
                    Responderemos o mais breve possível
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome
                      </label>
                      <Input placeholder="Seu nome" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        E-mail
                      </label>
                      <Input type="email" placeholder="seu@email.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefone
                      </label>
                      <Input type="tel" placeholder="(00) 00000-0000" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mensagem
                      </label>
                      <Textarea
                        placeholder="Descreva suas necessidades de segurança..."
                        rows={5}
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700"
                      size="lg"
                    >
                      Enviar Mensagem
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 scroll-reveal-right" id="contato-info">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start">
                    <div className="bg-red-100 rounded-full p-3 mr-4">
                      <Phone className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Telefone
                      </h3>
                      <p className="text-gray-600">(67) 3321-5555</p>
                      <p className="text-gray-600">(67) 99999-8888</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start">
                    <div className="bg-red-100 rounded-full p-3 mr-4">
                      <Mail className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        E-mail
                      </h3>
                      <p className="text-gray-600">
                        contato@aguiamonitoramentos.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start">
                    <div className="bg-red-100 rounded-full p-3 mr-4">
                      <MapPin className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Endereço
                      </h3>
                      <p className="text-gray-600">📍 Campo Grande - MS</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-600 to-red-800 text-white">
                <CardContent className="pt-6">
                  <img
                    src="/logo.webp"
                    alt="Horário de Atendimento Icon"
                    className="h-12 w-auto mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">
                    Horário de Atendimento
                  </h3>
                  <p className="mb-2">🕗 Segunda a Sexta: 8h às 18h</p>
                  <p className="mb-4">Sábado: 8h às 12h</p>
                  <p className="text-sm opacity-90">
                    * Monitoramento 24h todos os dias
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img
                  src="/logo.webp"
                  alt="Águia Monitoramentos Logo"
                  className="h-8 w-auto"
                />
                <div>
                  <h3 className="text-xl font-bold">Águia MS</h3>
                  <p className="text-xs text-gray-400">
                    Monitoramento Eletrônico
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Águia Monitoramentos – Segurança 24h com tecnologia, agilidade e
                confiança.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">SEO Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Sistema de Alarme
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    CFTV
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Controle de Acesso
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Monitoramento 24h
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Campo Grande-MS
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Depoimentos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Trabalhe Conosco
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-400 transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Redes Sociais</h4>
              <p className="text-gray-400 text-sm mb-4">
                Siga-nos nas redes sociais
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-gray-800 hover:bg-red-600 transition-colors rounded-full p-2"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="bg-gray-800 hover:bg-red-600 transition-colors rounded-full p-2"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="bg-gray-800 hover:bg-red-600 transition-colors rounded-full p-2"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; 2025 Águia Monitoramentos. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

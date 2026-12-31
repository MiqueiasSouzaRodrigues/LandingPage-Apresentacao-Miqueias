import React, { useState, useEffect } from 'react';
import { Mail, Phone, User, Code, Calendar, Check, Moon, Sun } from 'lucide-react';
import { init, send } from '@emailjs/browser';

const Index = () => {
  const [typedText, setTypedText] = useState('');
  const [currentSkill, setCurrentSkill] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fullText = "Miquéias Rodrigues";
  const skills = ['C# e .NET.', 'React e TypeScript.', 'APIs e integrações.', 'SQL.', 'IA e automação.'];

  // Initialize EmailJS
  useEffect(() => {
    init('-vIhx_oE46aDFQPdF');
  }, []);

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Typing effect for name
  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [typedText, fullText]);

  // Cycling through skills
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [skills.length]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Não registrar os dados enviados por visitantes no console.

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_name: 'Miquéias'
    };

    send('service_ceijgif', 'template_nhux2gj', templateParams)
      .then(() => {
        console.log('Mensagem enviada com sucesso!');
        setIsSubmitted(true);
        
        setFormData({
          name: '',
          email: '',
          message: ''
        });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 3000);
      })
      .catch((error) => {
        console.error('Erro ao enviar mensagem:', error);
      });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-8 md:pt-0 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 dark:from-blue-400/10 dark:to-purple-400/10"></div>
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 py-8 md:py-0">
          <div className="text-center lg:text-left space-y-4 md:space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Olá, eu sou{' '}
                <span className="text-blue-600 dark:text-blue-400 relative">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">Anápolis, Goiás · Brasil</p>
            </div>
            <div className="space-y-3 md:space-y-4">
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 font-medium">
                Desenvolvedor Full Stack
              </p>
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Atuo na evolução de aplicações web, integrações e regras de negócio.
                Trabalho e estudo tecnologias como{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400 transition-all duration-500">
                  {skills[currentSkill]}
                </span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#contact" 
                className="bg-blue-600 dark:bg-blue-500 text-white px-6 md:px-8 py-3 rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 hover:scale-105 hover:shadow-lg text-center"
              >
                Entre em Contato
              </a>
              <a 
                href="#about" 
                className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 md:px-8 py-3 rounded-lg font-medium hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 text-center"
              >
                Saiba Mais
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-blue-400 to-purple-500 dark:from-blue-500 dark:to-purple-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-300 overflow-hidden">
                <img 
                  src="/sua-foto.jpg" 
                  alt="Miquéias Rodrigues" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-3 md:p-4 shadow-lg animate-bounce">
                <Code size={24} className="text-blue-600 dark:text-blue-400 md:w-8 md:h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-20 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-gray-900 dark:text-white">
            Experiência e formação
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-100 to-purple-110 dark:from-blue-900/20 dark:to-purple-900/20 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
  <div className="flex items-center mb-4">
    <Calendar className="text-blue-600 dark:text-blue-400 mr-3" size={24} />
    <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">Experiência profissional</h3>
  </div>
  
  <div className="mb-4">
    <p className="font-semibold text-gray-900 dark:text-white">Wooba · Desenvolvedor Full Stack Júnior</p>
    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">ago. 2026 – atual</p>
    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base mt-2">C#/.NET, React, APIs, integrações, regras de negócio e investigação de falhas.</p>
  </div>
  <div className="mb-4">
    <p className="font-semibold text-gray-900 dark:text-white">Wooba · Desenvolvedor Trainee Backend</p>
    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">abr. – ago. 2026</p>
    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">Manutenção e evolução de sistemas .NET, análise de fluxos e integrações.</p>
  </div>
  <div>
    <p className="font-semibold text-gray-900 dark:text-white">MYCLOSE Community · Estágio Frontend</p>
    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">set. 2025 – abr. 2026</p>
    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">Vue, Nuxt e TypeScript; desenvolvimento e manutenção de interfaces.</p>
  </div>
</div>

              
              <div className="bg-gradient-to-r from-green-100 to-blue-110 dark:from-green-900/20 dark:to-blue-900/20 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-4">Formação e desenvolvimento contínuo</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm md:text-base">
                  <li className="flex items-center">
                    <Check className="text-green-600 dark:text-green-400 mr-2 flex-shrink-0" size={16} />
                    Estudos em Engenharia de Software · Instituto Infnet
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-600 dark:text-green-400 mr-2 flex-shrink-0" size={16} />
                    Estudos de inglês com foco em conversação
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-600 dark:text-green-400 mr-2 flex-shrink-0" size={16} />
                    Certificação em princípios de inteligência artificial · Instituto Infnet
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-6">Áreas de interesse</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  'Estruturas de Dados e Algoritmos',
                  'Programação Orientada a Objetos',
                  'Sistemas de Gerenciamento de Banco de Dados',
                  'Princípios de Engenharia de Software',
                  'APIs e Integrações',
                  'Inteligência Artificial Aplicada'
                ].map((subject, index) => (
                  <div 
                    key={index}
                    className="bg-gray-50 dark:bg-gray-800 p-3 md:p-4 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300 border-l-4 border-blue-600 dark:border-blue-400"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-gray-900 dark:text-gray-100 text-sm md:text-base">{subject}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 md:py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 transition-colors duration-300">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-gray-900 dark:text-white">
            Habilidades Técnicas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { name: 'C# / .NET', detail: 'Backend e regras de negócio' },
              { name: 'React / TypeScript', detail: 'Interfaces e componentes' },
              { name: 'APIs e integrações', detail: 'Contratos, estados e tratamento de falhas' },
              { name: 'SQL', detail: 'Consulta e validação de dados relacionais' },
              { name: 'Python', detail: 'Experimentos, automação e dados' },
              { name: 'Git / GitHub', detail: 'Versionamento e colaboração' }
            ].map((skill) => (
              <div key={skill.name} className="bg-white dark:bg-gray-800 p-5 md:p-6 rounded-xl shadow-lg">
                <h3 className="font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{skill.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-20 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-gray-900 dark:text-white">
            Entre em Contato
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-4 md:mb-6">
                  Vamos Nos Conectar
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
                  Gosto de conversar sobre desenvolvimento de software, experimentos técnicos e inteligência artificial aplicada.
                </p>
              </div>
              <div className="space-y-4">
                <a href="https://www.linkedin.com/in/miqueias-rodrigues-82b999339/" className="block text-blue-600 dark:text-blue-400 underline">LinkedIn</a>
                <a href="https://github.com/MiqueiasSouzaRodrigues" className="block text-blue-600 dark:text-blue-400 underline">GitHub</a>
                <div className="flex items-center space-x-4 p-3 md:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300">
                  <Mail className="text-blue-600 dark:text-blue-400 flex-shrink-0" size={20} />
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white text-sm md:text-base">Email</p>
                    <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm break-all">miqueias.pepisouza@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-3 md:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300">
                  <Phone className="text-blue-600 dark:text-blue-400 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm md:text-base">Telefone</p>
                    <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">+55 (62) 99208-7765</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Seu Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm md:text-base"
                    placeholder="Digite seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Endereço de Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm md:text-base"
                    placeholder="Digite seu email"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm md:text-base"
                    placeholder="Conte-me sobre seu projeto ou apenas diga olá!"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`w-full py-2 md:py-3 px-4 md:px-6 rounded-lg font-medium transition-all duration-300 text-sm md:text-base ${
                    isSubmitted
                      ? 'bg-green-600 text-white'
                      : 'bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 hover:scale-105'
                  }`}
                >
                  {isSubmitted ? 'Mensagem Enviada!' : 'Enviar Mensagem'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-6 md:py-8 px-4 transition-colors duration-300">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-gray-400 text-sm md:text-base">
            © 2026 Miqueias Rodrigues. Feito com paixão e muito café ☕
          </p>
        </div>
      </footer>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed bottom-4 md:bottom-6 right-4 md:right-6 p-2 md:p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 border border-gray-200 dark:border-gray-700"
        aria-label="Alternar modo escuro"
      >
        {isDarkMode ? <Sun size={20} className="md:w-6 md:h-6" /> : <Moon size={20} className="md:w-6 md:h-6" />}
      </button>
    </div>
  );
};

export default Index;

import React, { useState, useEffect } from 'react';
import { Mail, Phone, User, Code, Calendar, Check, Moon, Sun } from 'lucide-react';
import emailjs from '@emailjs/browser';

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
  const skills = ['JavaScript.', 'HTML & CSS.', 'React.', 'Node.js.', 'Python.', 'Git & GitHub.'];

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
    
    console.log('Enviando formulário com dados:', formData);

    // Inicializar EmailJS se ainda não foi feito
    emailjs.init('-vIhx_oE46aDFQPdF');

    // Preparar os dados do template
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_name: 'Miquéias',
    };

    emailjs.send(
      'service_ceijgif',      
      'template_v5qxk53',     
      templateParams,
      '-vIhx_oE46aDFQPdF'       
    )
    .then(() => {
      console.log('Mensagem enviada com sucesso!');
      setIsSubmitted(true);
      
      // Reset form data after successful submission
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
      alert('Erro ao enviar mensagem. Tente novamente.');
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 dark:from-blue-400/10 dark:to-purple-400/10"></div>
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-center lg:text-left space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white">
                Olá, eu sou{' '}
                <span className="text-blue-600 dark:text-blue-400 relative">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">21 anos</p>
            </div>
            <div className="space-y-4">
              <p className="text-2xl text-gray-700 dark:text-gray-200 font-medium">
                Estudante de Engenharia de Software
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Apaixonado por criar soluções inovadoras e aprender tecnologias de ponta.
                Atualmente me especializando em{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400 transition-all duration-500">
                  {skills[currentSkill]}
                </span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#contact" 
                className="bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Entre em Contato
              </a>
              <a 
                href="#about" 
                className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-lg font-medium hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
              >
                Saiba Mais
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Espaço para foto */}
              <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 dark:from-blue-500 dark:to-purple-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-300 overflow-hidden">
                {/* Placeholder para foto - substitua o src pela sua foto */}
                {
                <img 
                  src="/sua-foto.jpg" 
                  alt="Miquéias Rodrigues" 
                  className="w-full h-full object-cover rounded-full"
                />
                }
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-4 shadow-lg animate-bounce">
                <Code size={32} className="text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Formação Acadêmica
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <Calendar className="text-blue-600 dark:text-blue-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Estudos Atuais</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Bacharelado em Engenharia de Software na Faculdade de Tecnologia Infnet 
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">2025 - 2029 (Previsão)</p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Principais Conquistas</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center">
                    <Check className="text-green-600 dark:text-green-400 mr-2" size={16} />
                    Participante da Olimpíada de Astronomia e Astronáutica
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-600 dark:text-green-400 mr-2" size={16} />
                    Águia 2 no CS:GO – trabalho em equipe e raciocínio rápido 🦅
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-600 dark:text-green-400 mr-2" size={16} />
                    Conclusão do curso de Mecânica Industrial
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Disciplinas Principais</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  'Estruturas de Dados e Algoritmos',
                  'Programação Orientada a Objetos',
                  'Sistemas de Gerenciamento de Banco de Dados',
                  'Princípios de Engenharia de Software',
                  'Tecnologias de Desenvolvimento Web',
                  'Redes de Computadores'
                ].map((subject, index) => (
                  <div 
                    key={index}
                    className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300 border-l-4 border-blue-600 dark:border-blue-400"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-gray-900 dark:text-gray-100">{subject}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 transition-colors duration-300">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Habilidades Técnicas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'JavaScript', level: 90, color: 'bg-yellow-500' },
              { name: 'HTML & CSS', level: 95, color: 'bg-orange-500' },
              { name: 'React', level: 85, color: 'bg-blue-500' },
              { name: 'Node.js', level: 60, color: 'bg-green-500' },
              { name: 'Python', level: 45, color: 'bg-purple-500' },
              { name: 'Git & GitHub', level: 68, color: 'bg-gray-700' }
            ].map((skill, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div 
                    className={`${skill.color} h-3 rounded-full transition-all duration-1000 ease-out`}
                    style={{ 
                      width: `${skill.level}%`,
                      animationDelay: `${index * 200}ms`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Entre em Contato
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                  Vamos Nos Conectar
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                  Estou sempre animado para discutir novas oportunidades, colaborar em projetos 
                  ou simplesmente conversar sobre tecnologia e desenvolvimento de software.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300">
                  <Mail className="text-blue-600 dark:text-blue-400" size={24} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Email</p>
                    <p className="text-gray-600 dark:text-gray-300">miqueias.pepisouza@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300">
                  <Phone className="text-blue-600 dark:text-blue-400" size={24} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Telefone</p>
                    <p className="text-gray-600 dark:text-gray-300">+55 (62) 99208-7765</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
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
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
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
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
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
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    placeholder="Conte-me sobre seu projeto ou apenas diga olá!"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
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
      <footer className="bg-gray-900 dark:bg-black text-white py-8 px-4 transition-colors duration-300">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-gray-400">
            © 2025 Miqueias Rodrigues. Feito com paixão e muito café ☕
          </p>
        </div>
      </footer>

      {/* Dark Mode Toggle - Fixed position no canto inferior direito */}
      <button
        onClick={toggleDarkMode}
        className="fixed bottom-6 right-6 p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 border border-gray-200 dark:border-gray-700"
        aria-label="Alternar modo escuro"
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>
    </div>
  );
};

export default Index;

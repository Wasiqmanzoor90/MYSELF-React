import React, { useState, useEffect } from 'react';
import {
  Code2,
  User,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  ChevronDown,
  Database,
  Globe,
  MessageSquare,
  Bot,
  Smartphone,
  ShoppingCart,
  Server,

  Star,

  MapPin,
  Phone
} from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  icon: React.ReactNode;
  features: string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
}

function MainPage() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution built with C# .NET, featuring comprehensive product management, secure payment processing, and admin dashboard.",
      technologies: ["C#", ".NET Core", "SQL Server", "Entity Framework", "Bootstrap"],
      icon: <ShoppingCart className="w-6 h-6" />,
      features: ["Product Catalog", "Shopping Cart", "Payment Gateway", "Order Management", "Admin Panel"],
      category: "Web Development",
      githubUrl: "https://github.com/Wasiqmanzoor90/E-Commerce",
      liveUrl: "https://github.com/Wasiqmanzoor90/E-Commerce",
    },
    {
      id: 2,
      title: "Real-time Chat Application",
      description: "Modern chat application with Socket.IO for real-time messaging, user authentication, and group chat functionality.",
      technologies: ["Node.js", "Socket.IO", "Express", "MongoDB", "React"],
      icon: <MessageSquare className="w-6 h-6" />,
      features: ["Real-time Messaging", "Group Chats", "File Sharing", "User Authentication", "Message History"],
      category: "Real-time Apps",
      githubUrl: "https://github.com/Wasiqmanzoor90/Socket-Chat",
      liveUrl: "https://socket-io-steel.vercel.app/"
    },
    {
      id: 3,
      title: "AI Chat Integration",
      description: "Intelligent chat system integrated with AI APIs, built with Next.js for seamless user experience and smart responses.",
      technologies: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS", "Vercel"],
      icon: <Bot className="w-6 h-6" />,
      features: ["AI-Powered Responses", "Context Awareness", "Multi-language Support", "Custom Training", "API Integration"],
      category: "AI/ML",
      githubUrl: "https://github.com/Wasiqmanzoor90/AgentSync",
      liveUrl: "https://agent-sync-three.vercel.app/"
    },
    {
      id: 4,
      title: "React Native Mobile App",
      description: "Cross-platform mobile application with native performance, featuring offline capabilities and push notifications.",
      technologies: ["React Native", "TypeScript", "Redux", "Firebase", "Expo"],
      icon: <Smartphone className="w-6 h-6" />,
      features: ["Cross-platform", "Offline Mode", "Push Notifications", "Camera Integration", "Location Services"],
      category: "Mobile Development"
    }
  ];

  const skills = [
    { name: "C# / .NET", level: 95, icon: <Server className="w-5 h-5" /> },
    { name: "JavaScript", level: 92, icon: <Code2 className="w-5 h-5" /> },
    { name: "React / Next.js", level: 90, icon: <Globe className="w-5 h-5" /> },
    { name: "React Native", level: 85, icon: <Smartphone className="w-5 h-5" /> },
    { name: "Node.js", level: 88, icon: <Server className="w-5 h-5" /> },
    { name: "Database Design", level: 87, icon: <Database className="w-5 h-5" /> }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
           

            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-3 py-2 rounded-lg transition-all duration-300 ${activeSection === item.toLowerCase()
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-blue-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <div className="w-full h-0.5 bg-gray-600"></div>
                <div className="w-full h-0.5 bg-gray-600"></div>
                <div className="w-full h-0.5 bg-gray-600"></div>
              </div>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-blue-100">
              {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl">
              WM
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Wasiq Manzoor
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Full-Stack Developer & Software Engineer specializing in modern web technologies,
            mobile applications, and AI integration
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <Briefcase className="w-5 h-5" />
              View My Work
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Get In Touch
            </button>
          </div>

          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-blue-600 mx-auto" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white/50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center shadow-xl">
                <User className="w-32 h-32 text-blue-600" />
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                I'm a passionate full-stack developer with expertise in building scalable web applications,
                mobile apps, and AI-integrated solutions. With a strong foundation in both frontend and
                backend technologies, I create seamless digital experiences that solve real-world problems.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                My journey in software development has led me to work with cutting-edge technologies
                including C# .NET, React, Node.js, and React Native. I'm particularly excited about
                AI integration and real-time applications that enhance user engagement.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600">4+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-indigo-50 rounded-xl">
                  <div className="text-3xl font-bold text-indigo-600">6+</div>
                  <div className="text-gray-600">Technologies Mastered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Featured Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
              Explore my portfolio of innovative applications built with modern technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:-translate-y-2"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl text-white mr-4">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{project.title}</h3>
                      <span className="text-blue-600 font-medium">{project.category}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-2" />
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Updated buttons with actual links */}
                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center gap-2 no-underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Live Demo
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center no-underline"
                        title="View Source Code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}

                    {/* Fallback button if no links are available */}
                    {!project.liveUrl && !project.githubUrl && (
                      <button
                        disabled
                        className="flex-1 px-4 py-3 bg-gray-400 text-white rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Coming Soon
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white/50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Technical Skills</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
              Proficient in modern technologies and frameworks for full-stack development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg mr-3 text-blue-600">
                    {skill.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{skill.name}</h3>
                </div>

                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 mt-2 block text-right">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Get In Touch</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's discuss your next project
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>

              <div className="flex items-center p-4 bg-white rounded-xl shadow-lg">
                <Mail className="w-6 h-6 text-blue-600 mr-4" />
                <div>
                  <div className="font-medium text-gray-800">Email</div>
                  <div className="text-gray-600">wasiq.manzoor.dev@outlook.com</div>
                </div>
              </div>

              <div className="flex items-center p-4 bg-white rounded-xl shadow-lg">
                <Phone className="w-6 h-6 text-blue-600 mr-4" />
                <div>
                  <div className="font-medium text-gray-800">Phone</div>
                  <div className="text-gray-600">+91 9797094644</div>
                </div>
              </div>

              <div className="flex items-center p-4 bg-white rounded-xl shadow-lg">
                <MapPin className="w-6 h-6 text-blue-600 mr-4" />
                <div>
                  <div className="font-medium text-gray-800">Location</div>
                  <div className="text-gray-600">Srinagar, Jammu & Kashmir, India</div>
                </div>
              </div>

              <div className="flex space-x-4 pt-4">


                <a
                  href="https://github.com/Wasiqmanzoor90"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative p-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors inline-flex items-center justify-center group"
                  aria-label="Visit GitHub Profile"
                  title="GitHub"
                >
                  <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    GitHub
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/wasiqmanzoor1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center justify-center group"
                  aria-label="Visit LinkedIn Profile"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    LinkedIn
                  </span>
                </a>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Wasiq Manzoor
          </div>
          <p className="text-gray-400 mb-6">Full-Stack Developer & Software Engineer</p>

          <div className="flex justify-center space-x-6 mb-8">
            <a href="https://github.com/Wasiqmanzoor90"
              target="_blank"
              rel="noopener noreferrer">
              <button className="p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors">
                <Github className="w-5 h-5" />
              </button>
            </a>
            <a href="https://www.linkedin.com/in/wasiqmanzoor1/" target='_blank' rel="noopener noreferrer">
            <button className="p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors">
              <Linkedin className="w-5 h-5" />
            </button>
            <a href="https://wasiq.manzoor.dev@outlook.com/" target='_blank' rel="noopener noreferrer">
            <button className="p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors">
              <Mail className="w-5 h-5" />
            </button>
            </a>
            </a>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400">
              © 2025 Wasiq Manzoor. All rights reserved. Built with React & TypeScript
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainPage;
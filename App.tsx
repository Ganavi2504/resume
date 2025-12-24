
import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  GraduationCap, 
  Code2, 
  User, 
  Briefcase, 
  ChevronRight, 
  ExternalLink,
  MessageSquare,
  X,
  Send,
  Sparkles,
  Award
} from 'lucide-react';
import { askAssistant } from './services/geminiService';
import { Project, Education, Skill, ChatMessage } from './types';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const projects: Project[] = [
    {
      title: "ATS Resume Score Checker",
      description: "A tool that analyzes resume match percentages against job descriptions using keyword matching algorithms.",
      tags: ["Python", "NLTK", "Data Processing"]
    },
    {
      title: "Student Management System",
      description: "A database-driven application to manage student records, attendance, and performance tracking.",
      tags: ["Database Management", "UI Design"]
    },
    {
      title: "Excel Data Visualization Dashboard",
      description: "Comprehensive data analysis using Excel Pivot tables and Charts to visualize business trends.",
      tags: ["MS Excel", "Data Analysis"]
    }
  ];

  const education: Education[] = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "KLE Society’s Degree College",
      score: "Final Year",
      year: "2023 – Present"
    },
    {
      degree: "Pre-University (PCMB)",
      institution: "Mangalore Independent PU College",
      score: "70.66%",
      year: "2021 – 2023"
    },
    {
      degree: "10th Grade (SSLC)",
      institution: "Blue-Bell Public High School",
      score: "75.68%",
      year: "2021"
    }
  ];

  const skills: Skill[] = [
    {
      category: "Technical",
      items: ["Programming Basics", "Database Management", "MS Excel", "Data Visualization", "Operating Systems"]
    },
    {
      category: "Soft Skills",
      items: ["Communication", "Teamwork & Leadership", "Time Management", "Adaptability", "Problem Solving"]
    }
  ];

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg: ChatMessage = { role: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    try {
      const reply = await askAssistant(chatInput);
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm resting right now. Ask me later!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Ganavi S.</span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
            <a href="#education" className="hover:text-blue-600 transition-colors">Education</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center section-fade">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3 h-3" /> Ready for Entry-Level IT Roles
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Aspiring Software Developer <br /> & Computer Specialist.
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            I'm Ganavi, a final-year BCA student passionate about building efficient software and solving complex problems with a growth mindset.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Get in Touch
            </a>
            <a href="#projects" className="px-8 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all">
              View My Work
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden flex items-center justify-center border-4 border-white shadow-xl">
              <User className="w-32 h-32 text-slate-300" />
            </div>
            <div className="absolute -bottom-6 -right-6 p-6 bg-blue-600 rounded-2xl shadow-xl text-white hidden md:block">
              <Award className="w-8 h-8 mb-2" />
              <p className="font-bold text-lg">Quick Learner</p>
              <p className="text-blue-100 text-sm">Growth Oriented</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-blue-600">
              <ChevronRight className="w-5 h-5" />
              <span className="font-bold uppercase tracking-widest text-xs">About Me</span>
            </div>
            <h2 className="text-3xl font-bold">Driven by Technology & Creativity</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              I am a final-year Bachelor of Computer Applications student with a strong interest in programming and data management. 
              My journey in tech is fueled by curiosity and a desire to build applications that make life easier.
            </p>
            <p className="text-slate-600 leading-relaxed">
              I thrive in team environments, value clear communication, and approach every challenge with a problem-solving attitude. 
              Currently looking for entry-level roles where I can contribute and grow alongside industry experts.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Core Competencies</h2>
            <p className="text-slate-500">My technical and interpersonal toolkit.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  {idx === 0 ? <Code2 className="text-blue-600" /> : <User className="text-indigo-600" />}
                  <h3 className="text-xl font-bold">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill, sIdx) => (
                    <span key={sIdx} className="px-4 py-2 bg-slate-50 text-slate-700 text-sm font-medium rounded-xl border border-slate-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <GraduationCap className="w-10 h-10 text-blue-600" />
            <h2 className="text-3xl font-bold">Education</h2>
          </div>
          <div className="space-y-12">
            {education.map((edu, idx) => (
              <div key={idx} className="relative pl-8 border-l-2 border-slate-100">
                <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg">{edu.year}</span>
                </div>
                <p className="text-slate-600 font-medium">{edu.institution}</p>
                <p className="text-blue-600 font-bold mt-2">Score: {edu.score}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
            <p className="text-slate-500">Building solutions for real-world scenarios.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all p-8 flex flex-col h-full">
                <div className="bg-slate-50 p-4 rounded-2xl mb-6 flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-slate-300 group-hover:text-blue-500 transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900 text-white rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-slate-400 mb-12 text-lg">
            I'm currently looking for internships and entry-level IT opportunities. 
            Whether you have a question or just want to say hi, my inbox is open!
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            <a href="mailto:ganavi@example.com" className="group flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all">
                <Mail className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Email</span>
            </a>
            <a href="https://linkedin.com" target="_blank" className="group flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all">
                <Linkedin className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
            <a href="https://github.com" target="_blank" className="group flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all">
                <Github className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">GitHub</span>
            </a>
          </div>
          <p className="text-slate-500 text-sm">© 2024 Ganavi S. Built with React & AI.</p>
        </div>
      </section>

      {/* AI Assistant Chat Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {!isChatOpen ? (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="w-16 h-16 bg-blue-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
          >
            <MessageSquare className="w-8 h-8" />
          </button>
        ) : (
          <div className="w-80 md:w-96 h-[500px] bg-white rounded-3xl shadow-2xl flex flex-col border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            {/* Chat Header */}
            <div className="bg-blue-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none">Ganavi's AI Assistant</p>
                  <p className="text-[10px] text-blue-100 mt-1">Ask me anything about Ganavi</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:bg-white/10 p-1 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 text-sm text-slate-700 shadow-sm max-w-[85%]">
                Hi! I'm Ganavi's AI assistant. Want to know about her projects, skills, or education? Just ask!
              </div>
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 rounded-2xl text-sm shadow-sm max-w-[85%] ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-700 rounded-tl-none border border-slate-200'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 flex gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question..."
                  className="w-full bg-slate-100 border-none rounded-xl py-2 pl-4 pr-12 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute right-2 p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

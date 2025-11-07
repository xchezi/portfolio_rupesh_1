import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 inline-block">
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-4">
          Rupesh Sai
        </h1>

        <p className="text-xl md:text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-semibold mb-6">
          Frontend Developer & Web Enthusiast
        </p>

        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Building efficient, responsive, and user-centric web experiences with
          modern technologies. Passionate about clean code, performance optimization,
          and continuous learning.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Get In Touch
          </a>
        </div>

        <div className="flex gap-6 justify-center mb-16">
          <a
            href="mailto:nrupeshsai@gmail.com"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-700 hover:text-blue-600 hover:shadow-lg transition-all transform hover:scale-110"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com/Rupesh-Sai-N"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-700 hover:text-blue-600 hover:shadow-lg transition-all transform hover:scale-110"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/rupesh-sai-77397531a"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-700 hover:text-blue-600 hover:shadow-lg transition-all transform hover:scale-110"
          >
            <Linkedin size={20} />
          </a>
        </div>

        <div className="animate-bounce">
          <ChevronDown size={28} className="text-blue-600 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

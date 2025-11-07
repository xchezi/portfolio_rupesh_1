import { Heart, Code2, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-800 to-slate-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Code2 size={22} className="text-white" />
              </div>
              <span className="text-xl font-bold">Rupesh Sai</span>
            </div>
            <p className="text-slate-400">
              Frontend Developer passionate about building beautiful, responsive web experiences.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2"
                >
                  <ExternalLink size={14} />
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:nrupeshsai@gmail.com"
                className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <Mail size={18} />
                Email
              </a>
              <a
                href="https://linkedin.com/in/rupesh-sai-77397531a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Rupesh-Sai-N"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {[
                'JavaScript',
                'React',
                'HTML5',
                'CSS3',
                'Git',
                'MySQL',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-slate-400 flex items-center justify-center gap-2 mb-2">
            Built with <Heart size={16} className="text-red-500" /> by Rupesh Sai
          </p>
          <p className="text-slate-500 text-sm">
            © {currentYear} Rupesh Sai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

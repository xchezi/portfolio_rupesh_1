import { Mail, Linkedin, Github, Send, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const contactLinks = [
    {
      icon: Mail,
      title: 'Email',
      value: 'nrupeshsai@gmail.com',
      href: 'mailto:nrupeshsai@gmail.com',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'rupesh-sai-77397531a',
      href: 'https://linkedin.com/in/rupesh-sai-77397531a',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: Github,
      title: 'GitHub',
      value: 'Rupesh-Sai-N',
      href: 'https://github.com/Rupesh-Sai-N',
      color: 'from-slate-700 to-slate-900',
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-4">
          Get In Touch
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities.
          Feel free to reach out!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all group"
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${link.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="text-white" size={28} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    {link.title}
                  </h3>

                  <p className="text-slate-600 break-all hover:text-blue-600 transition-colors">
                    {link.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-white text-center shadow-xl">
          <h3 className="text-3xl font-bold mb-4">Ready to collaborate?</h3>
          <p className="text-lg mb-6 text-blue-100">
            Whether you have a question or a project proposal, I'd love to hear
            from you. Drop me a message and let's create something amazing together.
          </p>

          <a
            href="mailto:nrupeshsai@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg font-bold hover:shadow-xl transition-all transform hover:scale-105"
          >
            <Send size={20} />
            Send me an email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { ExternalLink, Github, Lock, BarChart3, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Encrypted Password Vault',
      subtitle: 'Secure Cloud Data Storage',
      description:
        'A sophisticated system featuring hybrid cryptography (AES + RSA) ensuring data confidentiality and integrity. Implements end-to-end encryption, efficient key management, and robust authentication for secure multi-user file sharing.',
      technologies: [
        'Cryptography',
        'AES Encryption',
        'RSA Encryption',
        'Authentication',
      ],
      icon: Lock,
      featured: true,
      color: 'from-red-500 to-pink-500',
    },
    {
      title: 'Expense Tracker',
      subtitle: 'Personal Finance Management',
      description:
        'A comprehensive finance management application built with C++ and modern OOP principles. Uses CSV for data persistence and STL for efficient data structure management.',
      technologies: ['C++', 'OOP', 'CSV', 'STL', 'Data Structures'],
      icon: BarChart3,
      featured: false,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Personal Portfolio Website',
      subtitle: 'Responsive Web Design',
      description:
        'A fully responsive portfolio website showcasing interactive design patterns and smooth animations. Features responsive layouts, dynamic navigation, and modern CSS techniques.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      icon: Globe,
      featured: false,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-4">
          Projects
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Building innovative solutions that combine technical excellence with
          practical problem-solving
        </p>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className={`rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all ${
                  project.featured
                    ? `bg-gradient-to-br ${project.color} text-white`
                    : 'bg-gradient-to-br from-slate-50 to-blue-50'
                }`}
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg ${
                        project.featured
                          ? 'bg-white'
                          : `bg-gradient-to-br ${project.color}`
                      }`}
                    >
                      <Icon
                        className={
                          project.featured ? `text-${project.color.split('-')[1]}-500` : 'text-white'
                        }
                        size={40}
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    {project.featured && (
                      <span className="inline-block px-4 py-1 bg-white bg-opacity-20 text-white text-sm font-semibold rounded-full mb-3 backdrop-blur-sm">
                        Featured Project
                      </span>
                    )}

                    <h3
                      className={`text-3xl font-bold mb-2 ${
                        project.featured ? 'text-white' : 'text-slate-800'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`text-lg font-semibold mb-4 ${
                        project.featured
                          ? 'text-blue-100'
                          : 'text-blue-600'
                      }`}
                    >
                      {project.subtitle}
                    </p>

                    <p
                      className={`text-lg leading-relaxed mb-6 ${
                        project.featured
                          ? 'text-blue-50'
                          : 'text-slate-700'
                      }`}
                    >
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-4 py-2 rounded-lg font-medium text-sm ${
                            project.featured
                              ? 'bg-white text-slate-700'
                              : 'bg-white text-slate-700 shadow-sm'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 flex-wrap">

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

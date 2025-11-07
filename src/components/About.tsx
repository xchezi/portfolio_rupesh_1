import { Zap, Eye, Code } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Eye,
      title: 'User-Focused Design',
      description: 'Building interfaces that prioritize user experience and accessibility',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Crafting fast, responsive applications with optimized code',
    },
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, well-structured code following best practices',
    },
  ];

  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">
          About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              I'm a detail-oriented frontend developer with a strong foundation in
              web technologies and a passion for building efficient, user-friendly
              interfaces. My journey in web development is driven by curiosity and
              a commitment to continuous learning.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              I specialize in creating responsive designs, implementing interactive
              features, and ensuring optimal performance. With experience in modern
              web technologies and a problem-solving mindset, I'm ready to contribute
              to dynamic projects and grow as a developer.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

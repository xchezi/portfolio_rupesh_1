import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Front-End Development Intern',
      company: 'DCTRO',
      duration: '26 May 2025 – 26 June 2025',
      location: 'Remote/On-site',
      description:
        'Developing responsive web interfaces and implementing interactive features using modern web technologies.',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'Responsive Design',
        'Flexbox/Grid',
        'Git/GitHub',
      ],
      highlight: true,
    },
    {
      title: '1M1B Green Internship Program',
      company: 'Various Organizations',
      duration: 'June – July 2024',
      location: 'India',
      description:
        'Participated in sustainability-focused tech innovation projects, combining technology with environmental consciousness.',
      skills: [
        'Project Collaboration',
        'Problem Solving',
        'Sustainability Tech',
        'Team Work',
      ],
      highlight: false,
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">
          Experience
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`rounded-xl p-8 transition-all ${
                exp.highlight
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xl'
                  : 'bg-white shadow-md hover:shadow-lg'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <h3
                    className={`text-2xl font-bold mb-2 ${
                      exp.highlight ? 'text-white' : 'text-slate-800'
                    }`}
                  >
                    {exp.title}
                  </h3>
                  <p
                    className={`text-lg font-semibold ${
                      exp.highlight ? 'text-blue-100' : 'text-blue-600'
                    }`}
                  >
                    {exp.company}
                  </p>
                </div>

                {exp.highlight && (
                  <span className="inline-block px-4 py-2 bg-white text-blue-600 text-sm font-bold rounded-full mt-2 md:mt-0">
                    Current
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{exp.location}</span>
                </div>
              </div>

              <p
                className={`mb-4 leading-relaxed ${
                  exp.highlight ? 'text-blue-50' : 'text-slate-700'
                }`}
              >
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      exp.highlight
                        ? 'bg-white text-blue-600'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

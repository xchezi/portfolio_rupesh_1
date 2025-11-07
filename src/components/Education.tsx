import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      institution: 'Easwari Engineering College',
      degree: 'B.E. Computer Science and Engineering',
      period: '2023 - 2027',
      status: 'Pursuing',
      description: 'Building strong foundation in CS fundamentals and engineering practices',
      icon: GraduationCap,
    },
    {
      institution: 'Murugappa Polytechnic College',
      degree: 'Diploma in Mechanical Engineering',
      period: 'Completed',
      status: 'Completed',
      description: 'Foundational engineering knowledge with hands-on technical training',
      icon: Award,
    },
    {
      institution: 'MK V GOVT Boys HR Sec School, Arani',
      degree: 'High School',
      period: 'Completed',
      status: 'Completed',
      description: 'Strong fundamental academic foundation',
      icon: Award,
    },
  ];

  return (
    <section id="education" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">
          Education
        </h2>

        <div className="space-y-6">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-8 shadow-md hover:shadow-lg transition-all border-l-4 border-blue-600"
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="text-white" size={28} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-800">
                          {edu.institution}
                        </h3>
                        <p className="text-lg font-semibold text-blue-700 mt-1">
                          {edu.degree}
                        </p>
                      </div>
                      <span
                        className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mt-2 md:mt-0 ${
                          edu.status === 'Pursuing'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600 text-sm mb-3">
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>

                    <p className="text-slate-700">{edu.description}</p>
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

export default Education;

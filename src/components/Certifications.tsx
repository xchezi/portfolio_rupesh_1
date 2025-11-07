import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Java Tools',
      issuer: 'Infosys Springboard',
      skills: 'Object-Oriented Programming, Java Fundamentals',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'HTML5 Certification',
      issuer: 'Infosys Springboard',
      skills: 'Semantic HTML, Web Standards, Structure',
      color: 'from-red-500 to-pink-500',
    },
    {
      title: 'CSS3 Certification',
      issuer: 'Infosys Springboard',
      skills: 'Advanced Styling, Animations, Responsive Design',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'C++ Fundamentals',
      issuer: 'Infosys Springboard',
      skills: 'Object-Oriented Concepts, STL, Algorithms',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'Networking Basics',
      issuer: 'CISCO',
      skills: 'Network Fundamentals, TCP/IP, OSI Model',
      color: 'from-slate-600 to-slate-800',
    },
  ];

  return (
    <section id="certifications" className="py-20 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">
          Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${cert.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <Award className="text-white" size={28} />
                </div>
                <CheckCircle size={20} className="text-green-500" />
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-2">
                {cert.title}
              </h3>

              <p className="text-blue-600 font-semibold text-sm mb-3">
                {cert.issuer}
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                {cert.skills}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

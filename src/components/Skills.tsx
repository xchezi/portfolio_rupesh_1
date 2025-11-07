import {
  Code,
  Globe,
  Database,
  GitBranch,
  Users,
  Lightbulb,
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: ['JavaScript', 'Basic Java', 'C/C++'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Web Technologies',
      icon: Globe,
      skills: ['HTML5', 'CSS3', 'Responsive Design', 'DOM Manipulation'],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['MySQL', 'Database Design', 'Query Optimization'],
      color: 'from-teal-500 to-cyan-600',
    },
    {
      title: 'Version Control',
      icon: GitBranch,
      skills: ['Git', 'GitHub', 'Branch Management'],
      color: 'from-slate-600 to-slate-700',
    },
    {
      title: 'Soft Skills',
      icon: Users,
      skills: ['Team Collaboration', 'Problem Solving', 'Adaptability'],
      color: 'from-indigo-500 to-blue-600',
    },
    {
      title: 'Design & Layout',
      icon: Lightbulb,
      skills: ['Flexbox', 'CSS Grid', 'Web Layout', 'UI/UX Basics'],
      color: 'from-violet-500 to-indigo-600',
    },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

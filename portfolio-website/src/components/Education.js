import React from 'react';

const Education = () => {
  const education = [
    {
      number: '1',
      degree: 'Bachelor of Technology',
      field: 'Electronics and Communication Engineering',
      institution: 'G.B. Pant Government Engineering College, GGSIPU',
      location: 'Delhi, India',
      period: '2019 - 2023',
      percentage: '76.50%',
    },
    {
      number: '2',
      degree: 'Senior Secondary (XII)',
      field: 'Physics, Chemistry, Mathematics',
      institution: 'Ashok Memorial Public School, Faridabad',
      location: 'CBSE Board | Haryana, India',
      period: '2018 - 2019',
      percentage: '82.30%',
    },
    {
      number: '3',
      degree: 'Secondary (X)',
      field: 'CBSE Board',
      institution: 'Ashok Memorial Public School, Faridabad',
      location: 'Haryana, India',
      period: '2016 - 2017',
      percentage: '87.40%',
    },
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Education & Academic Excellence
        </h2>
        
        <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          My educational journey reflects a strong commitment to both technical knowledge and creative thinking. 
          From excelling in secondary education to earning my engineering degree, I've built a solid foundation 
          that informs my design work today.
        </p>
        
        <div className="space-y-8">
          {education.map((edu) => (
            <div
              key={edu.number}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {edu.number}
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                  <p className="text-lg text-blue-600 font-semibold mb-3">{edu.field}</p>
                  <p className="text-gray-700 mb-2">{edu.institution}</p>
                  <p className="text-gray-600 mb-3">{edu.location} | {edu.period}</p>
                  <div className="inline-block bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-lg">
                    <p className="text-blue-700 font-semibold">Percentage: {edu.percentage}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

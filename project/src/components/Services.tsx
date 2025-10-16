import { CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Live Online Tutoring',
      description: 'Interactive sessions with expert teachers',
      features: [
        'Weekly live classes via Zoom/Google Meet',
        'Q&A sessions with experienced educators',
        'Small group discussions for better engagement',
        'Recorded sessions available for review',
      ],
      image: '🎓',
    },
    {
      title: 'Comprehensive Study Materials',
      description: 'Everything you need in one place',
      features: [
        'HD video lessons covering all GTLE topics',
        'Downloadable PDF revision notes',
        'Subject-specific study guides',
        'Quick reference cheat sheets',
      ],
      image: '📖',
    },
    {
      title: 'Practice & Assessment',
      description: 'Test yourself and track progress',
      features: [
        'Full-length mock examinations',
        'Topic-based practice quizzes',
        'Instant feedback and explanations',
        'Performance analytics dashboard',
      ],
      image: '✅',
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Flexible learning options designed to fit your schedule and learning style.
          </p>
        </div>

        <div className="space-y-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center bg-white rounded-2xl p-8 lg:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="flex-1">
                <div className="text-6xl mb-6">{service.image}</div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full">
                <div className="aspect-video bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <div className="text-white text-center p-6">
                    <div className="text-4xl mb-4">{service.image}</div>
                    <p className="text-xl font-semibold">{service.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

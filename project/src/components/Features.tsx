import { Video, FileText, Users, TrendingUp, MessageCircle, Award } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Video,
      title: 'Recorded Video Lessons',
      description: 'Access comprehensive video tutorials covering all GTLE topics, available anytime, anywhere.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Users,
      title: 'Live Tutoring Sessions',
      description: 'Join interactive online classes with experienced educators via Zoom and Google Meet.',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: FileText,
      title: 'Practice Tests & Quizzes',
      description: 'Test your knowledge with realistic mock exams and track your progress over time.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: TrendingUp,
      title: 'Personalized Study Plans',
      description: 'Get customized learning paths tailored to your strengths and areas for improvement.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Study Groups',
      description: 'Connect with fellow trainees, share resources, and get support from our community.',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Award,
      title: 'Expert-Curated Content',
      description: 'Learn from materials designed by certified teachers who understand the GTLE inside out.',
      color: 'bg-pink-100 text-pink-600',
    },
  ];

  return (
    <section id="features" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our comprehensive platform provides all the tools and resources you need to excel in your teaching career.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 bg-white"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

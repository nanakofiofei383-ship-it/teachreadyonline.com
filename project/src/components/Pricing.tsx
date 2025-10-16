import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Basic',
      price: '100',
      period: 'month',
      description: 'Perfect for focused exam preparation',
      features: [
        'Access to all video lessons',
        'Live tutoring sessions',
        'Practice quizzes',
        'WhatsApp study group',
        'Study progress tracking',
        'PDF revision notes',
      ],
      popular: false,
      cta: 'Get Started',
    },
    {
      name: 'Standard',
      price: '280',
      period: 'one-time',
      description: 'Test yourself before the big day',
      features: [
        '5 full-length mock exams',
        'Instant results & feedback',
        'Detailed answer explanations',
        'Performance analytics',
        'Exam tips & strategies',
        'Valid for 3 months',
      ],
      popular: true,
      cta: 'Buy Now',
    },
    {
      name: 'Complete Package',
      price: '450',
      period: '3 months',
      description: 'Best value for comprehensive prep',
      features: [
        'Everything in Monthly Pass',
        'All mock exam bundles included',
        'Priority support',
        'One-on-one mentoring session',
        'Exclusive webinar access',
        'Certificate of completion',
      ],
      popular: false,
      cta: 'Start Now',
    },
  ];

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Affordable Plans for Every Student
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the plan that works best for your study needs and budget. All plans come with our success guarantee.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-2xl scale-105'
                  : 'bg-white border-2 border-gray-200 hover:border-blue-300'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    plan.popular ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.popular ? 'text-blue-100' : 'text-gray-600'
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="text-center mb-6">
                <div className="flex items-start justify-center">
                  <span
                    className={`text-2xl font-bold ${
                      plan.popular ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    ₵
                  </span>
                  <span
                    className={`text-5xl font-bold ${
                      plan.popular ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {plan.price}
                  </span>
                </div>
                <p
                  className={`text-sm mt-2 ${
                    plan.popular ? 'text-blue-100' : 'text-gray-600'
                  }`}
                >
                  per {plan.period}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'text-yellow-400' : 'text-blue-600'
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? 'text-blue-50' : 'text-gray-700'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-lg font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-white text-blue-600 hover:bg-blue-50 shadow-lg'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Special offer: Invite a friend and earn a free week of access!
          </p>
          <p className="text-sm text-gray-500">
            All prices in Ghana Cedis (₵). Secure payment processing.
          </p>
        </div>
      </div>
    </section>
  );
}

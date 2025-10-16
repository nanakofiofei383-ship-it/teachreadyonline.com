import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Kwame Mensah',
      role: 'Recent GTLE Graduate',
      college: 'Accra College of Education',
      content: 'TeachReady Online made all the difference in my preparation. The mock exams were exactly like the real thing, and the tutors were always there to help. I passed on my first attempt!',
      rating: 5,
      avatar: '👨🏿‍🎓',
    },
    {
      name: 'Ama Osei',
      role: 'Licensed Teacher',
      college: 'Kumasi Teachers College',
      content: 'The video lessons were clear and easy to follow. I could study at my own pace, which was perfect for my schedule. The WhatsApp group was also incredibly supportive.',
      rating: 5,
      avatar: '👩🏿‍🏫',
    },
    {
      name: 'Kofi Asante',
      role: 'Final Year Student',
      college: 'Tamale College of Education',
      content: 'Living in a remote area, I struggled to find quality exam prep resources. TeachReady Online gave me everything I needed online. Worth every cedi!',
      rating: 5,
      avatar: '👨🏿‍💼',
    },
    {
      name: 'Abena Boateng',
      role: 'Certified Teacher',
      college: 'Winneba Teachers College',
      content: 'The personalized study plan helped me focus on my weak areas. The progress tracking kept me motivated throughout my preparation journey.',
      rating: 5,
      avatar: '👩🏿‍💻',
    },
  ];

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Success Stories from Our Students
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of trainee teachers who achieved their teaching dreams with TeachReady Online.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <Quote className="w-10 h-10 text-blue-200" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                "{testimonial.content}"
              </p>

              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600">{testimonial.college}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Join 2,000+ Students Who Trust TeachReady Online
          </h3>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            With a 95% pass rate, we're proud to be Ghana's leading GTLE preparation platform.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-yellow-400">95%</div>
              <div className="text-sm text-blue-100 mt-1">Pass Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400">2,000+</div>
              <div className="text-sm text-blue-100 mt-1">Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400">50+</div>
              <div className="text-sm text-blue-100 mt-1">Video Lessons</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400">4.9/5</div>
              <div className="text-sm text-blue-100 mt-1">Student Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

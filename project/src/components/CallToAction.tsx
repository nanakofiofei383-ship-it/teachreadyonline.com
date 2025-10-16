import { ArrowRight, Gift } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full mb-6">
            <Gift className="w-5 h-5" />
            <span className="font-semibold">Limited Time Offer</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Start Your Success Journey?
          </h2>

          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join today and get access to all our resources. Start preparing for the GTLE with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button className="group bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-all duration-200 font-semibold flex items-center space-x-2 shadow-xl">
              <span>Get Started Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="bg-transparent text-white px-8 py-4 rounded-lg border-2 border-white hover:bg-white/10 transition-all duration-200 font-semibold">
              Schedule a Free Demo
            </button>
          </div>

          <div className="text-blue-100 text-sm space-y-2">
            <p>🎁 First 100 students get 20% off</p>
            <p>💯 Money-back guarantee if you're not satisfied</p>
            <p>📱 Instant access on all devices</p>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="font-bold text-lg mb-2">Expert Teachers</h3>
            <p className="text-blue-100 text-sm">
              Learn from certified educators with years of teaching experience
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
            <div className="text-3xl mb-3">⏰</div>
            <h3 className="font-bold text-lg mb-2">Study Anytime</h3>
            <p className="text-blue-100 text-sm">
              Access lessons 24/7 and study at your own pace
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
            <div className="text-3xl mb-3">🤝</div>
            <h3 className="font-bold text-lg mb-2">Community Support</h3>
            <p className="text-blue-100 text-sm">
              Join active study groups and connect with fellow trainees
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

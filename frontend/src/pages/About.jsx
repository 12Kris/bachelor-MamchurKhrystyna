import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WelcomeSection from '../components/about/WelcomeSection';
import ProcessSteps from '../components/about/ProcessSteps';
import FeaturesSection from '../components/about/FeaturesSection';

function About() {
  return (
    <div>
      <WelcomeSection />
      <ProcessSteps />
      <FeaturesSection />

      <section className="py-14 md:py-24 bg-gradient-to-r from-rose-500 to-orange-400">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">

          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">
            Ready to find your next role?
          </h2>
          <p className="text-rose-100 text-base md:text-lg mb-6 md:mb-8">
            Browse open positions and save the ones that match your skills
          </p>
          <Link
            to="/vacancies"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white hover:bg-rose-50 text-rose-600 px-8 py-3.5 rounded-xl font-semibold text-base transition-colors shadow-lg"
          >
            Browse Vacancies <ArrowRight className="w-4 h-4" />
          </Link>

        </div>
      </section>
    </div>
  );
}

export default About;

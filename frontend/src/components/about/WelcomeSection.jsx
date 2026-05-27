import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

function WelcomeSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 px-4 sm:px-6 pt-16">
      <div className="w-full max-w-3xl mx-auto text-center">

<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-5 md:mb-6">
          Your next job is already
          <br />
          <span className="bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent">
            waiting for you
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed">
          Upload your CV and let our AI find the roles that truly fit you -
          no endless scrolling, no guesswork. Just the right matches, instantly
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            to="/ai-match"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-600 hover:to-orange-500 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-all shadow-lg shadow-rose-200 hover:shadow-rose-300 hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            Try AI Match 
          </Link>

          <Link
            to="/vacancies"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-rose-200 hover:border-rose-300 hover:bg-rose-50 text-slate-700 px-8 py-3.5 rounded-xl font-semibold text-base transition-colors"
          >
            Browse Vacancies <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WelcomeSection;

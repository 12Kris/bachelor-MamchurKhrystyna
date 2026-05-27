import { useEffect, useRef, useState } from 'react';
import { UserPlus, Upload, Sparkles, Send } from 'lucide-react';
import Card from '../Card';
import IconTile from '../IconTile';

const steps = [
  {
    icon: UserPlus,
    title: 'Create an account',
    description: 'Sign up in seconds. Your saved jobs and resume are stored safely on your profile',
  },
  {
    icon: Upload,
    title: 'Upload your CV',
    description: 'Drop your resume in PDF or DOCX format - our AI reads it so you don\'t have to fill out any forms',
  },
  {
    icon: Sparkles,
    title: 'Get your matches',
    description: 'Our model compares your skills against every vacancy and ranks the best fits for you',
  },
  {
    icon: Send,
    title: 'Apply with confidence',
    description: 'Review the matched roles and apply to the positions that excite you most',
  },
];

function ProcessSteps() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let hasScrolled = false;
    const onScroll = () => { hasScrolled = true; };
    window.addEventListener('scroll', onScroll, { once: true });

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasScrolled) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-14 md:py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">How it works</h2>
          <p className="text-slate-500 text-base md:text-lg">Four simple steps to find your next opportunity</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Card
                key={step.title}
                className={`p-5 sm:p-7 shadow-sm transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 160}ms` }}
              >
                <div className="relative inline-flex mb-6">
                  <IconTile className="w-16 h-16 rounded-2xl">
                    <Icon className="w-7 h-7 text-rose-500" />
                  </IconTile>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                    {index + 1}
                  </span>
                </div>

                <h3 className="font-bold text-slate-800 text-lg mb-3">{step.title}</h3>
                <p className="text-base text-slate-500 leading-relaxed">{step.description}</p>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ProcessSteps;

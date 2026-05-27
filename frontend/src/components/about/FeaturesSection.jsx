import { Sparkles, Heart, FileText } from 'lucide-react';
import Card from '../Card';
import IconTile from '../IconTile';

const features = [
  {
    icon: Sparkles,
    title: 'AI Matching',
    description: 'Upload your CV once and let our model instantly surface the roles that fit your skills',
  },
  {
    icon: Heart,
    title: 'Save & Revisit',
    description: 'Bookmark roles you like and manage them from your profile whenever you\'re ready to apply',
  },
  {
    icon: FileText,
    title: 'CV Storage',
    description: 'Upload your CV once and it\'s saved to your profile - ready to use every time you apply',
  },
];

function FeaturesSection() {
  return (
    <section className="py-14 md:py-20 lg:py-24 bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Why MyCareerPath?</h2>
          <p className="text-slate-500 text-base md:text-lg">Built for job seekers who value their time</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="p-5 sm:p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <IconTile className="w-12 h-12 rounded-xl mb-5">
                  <Icon className="w-5 h-5 text-rose-500" />
                </IconTile>
                <h3 className="font-bold text-lg mb-3 text-slate-800">{feature.title}</h3>
                <p className="text-base leading-relaxed flex-1 text-slate-500">{feature.description}</p>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FeaturesSection;

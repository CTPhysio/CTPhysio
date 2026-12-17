import React from 'react';
import { MessageCircle, Search, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    title: "We Listen",
    description: "Tell us what has been troubling you and what you would like to get back to."
  },
  {
    icon: Search,
    title: "We Discuss Your Options",
    description: "Meet a physiotherapist and explore whether physiotherapy or a strength class could help."
  },
  {
    icon: CheckCircle,
    title: "You Choose Your Next Step",
    description: "Leave with a clearer understanding of your options, without pressure to book."
  }
];

const HowWeHelp: React.FC = () => {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-700 text-center mb-4 leading-tight">
            What To Expect At Your Free 20-Minute Discovery Visit
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed text-center mb-10">
            A free 20-minute visit to meet a physiotherapist, discuss your concerns and goals, and decide whether physiotherapy or a strength class is suitable. It isn’t a full assessment or treatment session, and there’s no obligation to book.
          </p>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center mb-4 border border-sky-100">
                    <Icon size={22} className="text-sky-500" />
                  </div>
                  <h3 className="font-bold text-navy-700 text-base mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;

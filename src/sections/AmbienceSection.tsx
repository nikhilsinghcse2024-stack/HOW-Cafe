import React from 'react';
import { AMBIENCE_CARDS } from '../data/content';
import { SafeImage } from '../components/SafeImage';

export const AmbienceSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-script text-2xl text-[#C4623B]">Ambience &amp; Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
            Perfect for friends, couples, students, and family
          </h2>
          <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 leading-relaxed">
            Cosy corners, warm lighting, photo-friendly plaster walls, and a relaxed welcome—whether
            you are catching up after college or grabbing a quick evening bite.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AMBIENCE_CARDS.map((card) => (
            <article
              key={card.id}
              className="rounded-2xl overflow-hidden bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={card.image}
                  alt={`${card.audience} at HOW Cafe`}
                  objectPosition={card.imgPos}
                  className="w-full h-full"
                />
              </div>
              <div className="p-4 flex-1">
                <p className="text-xs font-semibold text-[#C4623B] dark:text-[#E3BFAE]">{card.audience}</p>
                <h3 className="font-display text-lg font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
                  {card.title}
                </h3>
                <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 leading-relaxed">
                  {card.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

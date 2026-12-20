import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/content';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

export const JournalSection: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section id="journal" className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-script text-2xl text-[#C4623B]">From Our Journal</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
            Cafe Guides &amp; Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNAL_ARTICLES.map((art) => (
            <article
              key={art.slug}
              onClick={() => navigate(`/journal/${art.slug}`)}
              className="group rounded-2xl overflow-hidden bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 flex flex-col cursor-pointer hover:border-[#C4623B] transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">
                    {art.date} · {art.readTime}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-2 leading-snug group-hover:text-[#C4623B] transition-colors">
                    {art.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4623B] dark:text-[#E3BFAE]">
                  Read article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

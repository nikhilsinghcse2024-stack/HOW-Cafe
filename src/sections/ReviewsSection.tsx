import React, { useState } from 'react';
import { Star, ExternalLink, CheckCircle2 } from 'lucide-react';
import { GOOGLE_REVIEWS, WHAT_GUESTS_LOVE } from '../data/reviews';
import { siteConfig } from '../data/siteConfig';

export const ReviewsSection: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-[#EDE2D3] dark:bg-[#1B1613] border-y border-[#B98B3E]/25"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">Real Guest Voices</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              Customer Reviews
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5B5046] dark:text-[#CBBBA7]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E1915] dark:text-[#F4ECE1]">
                <Star className="w-4 h-4 fill-[#CFA355] text-[#CFA355]" />
                <span className="tabular-nums">{siteConfig.rating.ratingValue}</span> on Google
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.contact.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border border-[#B98B3E]/60 text-xs font-medium text-[#1E1915] dark:text-[#F4ECE1] inline-flex items-center gap-1.5 hover:bg-[#FAF5EE] dark:hover:bg-[#231D19] transition-colors"
            >
              See all reviews on Google <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={siteConfig.contact.googleWriteReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              Write a review on Google <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* What guests love strip */}
        <div className="mb-10 py-4 border-y border-[#B98B3E]/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#1E1915] dark:text-[#F4ECE1]">
          <span className="font-semibold text-[#C4623B]">What guests love:</span>
          {WHAT_GUESTS_LOVE.map((phrase) => (
            <span key={phrase} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4F5D3A] dark:text-[#9CB37B]" />
              {phrase}
            </span>
          ))}
        </div>

        {/* Exactly 5 Real Google Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GOOGLE_REVIEWS.map((rev) => {
            const isExpanded = Boolean(expanded[rev.id]);
            const isLong = rev.text.length > 120;
            const shownText = !isLong || isExpanded ? rev.text : `${rev.text.slice(0, 118)}...`;

            return (
              <article
                key={rev.id}
                className="rounded-2xl p-5 bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/30 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[#14110F] dark:bg-[#B98B3E] text-[#F4ECE1] dark:text-[#14110F] font-semibold text-xs flex items-center justify-center shrink-0">
                        {rev.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#1E1915] dark:text-[#F4ECE1] truncate">
                          {rev.author}
                        </h3>
                        <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7] flex flex-wrap items-center gap-1.5">
                          {rev.isLocalGuide && (
                            <span className="font-medium text-[#B98B3E]">Local Guide</span>
                          )}
                          <span>{rev.badge.replace('Local Guide · ', '')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{rev.timeAgo}</span>
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#5B5046] dark:text-[#CBBBA7] shrink-0">
                      Google
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#1E1915] dark:text-[#F4ECE1]/95 leading-relaxed">
                    &ldquo;{shownText}&rdquo;
                  </p>
                  {isLong && (
                    <button
                      onClick={() => setExpanded((prev) => ({ ...prev, [rev.id]: !prev[rev.id] }))}
                      className="mt-1.5 text-xs font-medium text-[#C4623B] hover:underline cursor-pointer"
                    >
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}

                  {rev.visitMeta && (
                    <p className="mt-3 text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">{rev.visitMeta}</p>
                  )}
                  {rev.dishMention && (
                    <p className="mt-1.5 text-xs text-[#4F5D3A] dark:text-[#9CB37B] font-medium">
                      Dish mentioned: {rev.dishMention}
                    </p>
                  )}
                </div>

                {rev.subRatings && (
                  <div className="pt-3 border-t border-[#B98B3E]/20 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-[#9B7228] dark:text-[#DFB96E] tabular-nums">
                    <span>Food {rev.subRatings.food}</span>
                    <span aria-hidden="true">·</span>
                    <span>Service {rev.subRatings.service}</span>
                    <span aria-hidden="true">·</span>
                    <span>Atmosphere {rev.subRatings.atmosphere}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

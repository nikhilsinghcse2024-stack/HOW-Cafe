import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { JOURNAL_ARTICLES } from '../data/content';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

const PageWrapper: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => {
  const { navigate } = useApp();
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-3xl mx-auto px-4 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2">{subtitle}</p>
        )}
        <div className="mt-8 space-y-5 text-sm sm:text-base text-[#1E1915]/90 dark:text-[#F4ECE1]/90 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => (
  <PageWrapper title="Privacy Policy" subtitle={`${siteConfig.brandName}, Kamla Nagar, Agra`}>
    <p>
      This website uses browser <code>localStorage</code> to remember your shopping cart, favourite
      items, past WhatsApp order summaries, table reservation requests, theme preference, and
      language preference directly on your device.
    </p>
    <p>
      When you choose to place an order or submit a reservation/enquiry via WhatsApp, the text
      you compose is sent directly to {siteConfig.contact.phoneDisplay} through WhatsApp under
      WhatsApp&apos;s own privacy policy. We do not sell or share your personal details with third
      parties.
    </p>
  </PageWrapper>
);

export const TermsPage: React.FC = () => (
  <PageWrapper title="Terms of Service" subtitle={`Updated for ${siteConfig.brandName}`}>
    <p>
      All menu items at {siteConfig.brandName} are 100% vegetarian and prepared fresh to order.
      Menu prices listed on this site are in Indian Rupees (₹). Unless otherwise confirmed at the
      counter, combo offers shown on the website are placeholder bundles subject to confirmation.
    </p>
    <p>
      Orders submitted via WhatsApp are confirmed only after reply from the cafe team. Seating is
      limited, so table reservations—especially on weekends—are held subject to availability.
    </p>
  </PageWrapper>
);

export const RefundPage: React.FC = () => (
  <PageWrapper title="Refund & Cancellation Policy" subtitle="Pay at pickup or delivery">
    <p>
      Because orders on this website are placed via WhatsApp with &ldquo;Pay at pickup/delivery&rdquo;
      and no online payment gateway is used, no online charges are collected.
    </p>
    <p>
      If you need to modify or cancel a pre-order or table reservation, please call us immediately
      at {siteConfig.contact.phoneDisplay} or reply on WhatsApp before preparation begins.
    </p>
  </PageWrapper>
);

export const JournalArticlePage: React.FC<{ slug: string }> = ({ slug }) => {
  const { scrollToSection } = useApp();
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) return <NotFoundPage />;

  return (
    <PageWrapper title={article.title} subtitle={`${article.date} · ${article.readTime}`}>
      <div className="rounded-2xl overflow-hidden border border-[#B98B3E]/30 aspect-[16/9]">
        <SafeImage src={article.image} alt={article.title} className="w-full h-full" />
      </div>
      {article.body.map((para, idx) => (
        <p key={idx}>{para}</p>
      ))}
      <div className="pt-6 border-t border-[#B98B3E]/25 flex flex-wrap gap-3">
        <button
          onClick={() => scrollToSection('menu')}
          className="px-5 py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-medium cursor-pointer"
        >
          View Our Pure Veg Menu
        </button>
        <button
          onClick={() => scrollToSection('reserve')}
          className="px-5 py-2.5 rounded-full border border-[#B98B3E]/60 text-sm font-medium cursor-pointer"
        >
          Reserve a Table
        </button>
      </div>
    </PageWrapper>
  );
};

export const NotFoundPage: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="pt-32 pb-24 min-h-[75vh] flex flex-col items-center justify-center text-center px-4 bg-[#F4ECE1] dark:bg-[#14110F]">
      <p className="font-script text-3xl text-[#C4623B]">Oops!</p>
      <h1 className="font-display text-6xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1 tabular-nums">
        404
      </h1>
      <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-3 max-w-sm">
        We couldn&apos;t find that page—but the coffee is still brewing at HOW Cafe.
      </p>
      <button
        onClick={() => navigate('/')}
        className="mt-6 px-6 py-3 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-semibold cursor-pointer"
      >
        Return Home
      </button>
    </div>
  );
};

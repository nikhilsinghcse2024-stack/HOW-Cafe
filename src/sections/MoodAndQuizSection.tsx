import React, { useMemo, useState } from 'react';
import { RotateCcw, Plus, ArrowRight } from 'lucide-react';
import { MOOD_PRESETS, QUIZ_QUESTIONS } from '../data/content';
import { useApp } from '../context/AppContext';
import { formatRs } from '../utils/hours';
import { VegMark } from '../components/VegMark';

export const MoodAndQuizSection: React.FC = () => {
  const { menuItems, setActiveMenuCategories, scrollToSection, addToCart, setSelectedItem } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const isDone = step >= QUIZ_QUESTIONS.length;

  const recommendations = useMemo(() => {
    if (!isDone) return [];
    const mood = answers.mood;
    const hunger = answers.hunger;
    const budget = answers.budget;
    const spice = answers.spice;

    const maxPrice = budget === 'low' ? 120 : budget === 'mid' ? 160 : 250;

    let pool = menuItems.filter((item) => item.price <= maxPrice);

    if (spice === 'spicy') {
      const spicyPool = pool.filter((i) => i.isSpicy);
      if (spicyPool.length >= 2) pool = spicyPool;
    }

    const catBoost = new Set<string>();
    if (mood === 'chill') ['cold-coffee', 'mojito', 'shakes'].forEach((c) => catBoost.add(c));
    if (mood === 'comfort') ['pasta', 'pizza', 'maggie', 'garlic-bread', 'sandwich'].forEach((c) => catBoost.add(c));
    if (mood === 'sweet') ['brownie', 'shakes', 'hot-chocolate'].forEach((c) => catBoost.add(c));
    if (mood === 'crunch') ['momo', 'fries', 'chinese', 'nachos', 'burger'].forEach((c) => catBoost.add(c));

    if (hunger === 'sip') ['hot-coffee', 'cold-coffee', 'mojito', 'shakes', 'hot-chocolate'].forEach((c) => catBoost.add(c));
    if (hunger === 'meal') ['pasta', 'pizza', 'chinese', 'wrap'].forEach((c) => catBoost.add(c));
    if (hunger === 'group') ['pizza', 'momo', 'nachos', 'garlic-bread', 'fries'].forEach((c) => catBoost.add(c));

    const scored = pool.map((item) => {
      let score = 0;
      if (catBoost.has(item.category)) score += 3;
      if (item.tags.includes("How's Special")) score += 2;
      if (item.tags.includes('Guest favourite')) score += 2;
      if (spice === 'spicy' && item.isSpicy) score += 2;
      if (spice === 'mild' && !item.isSpicy) score += 1;
      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score || a.item.price - b.item.price);
    return scored.slice(0, 3).map((s) => s.item);
  }, [isDone, answers, menuItems]);

  const handleSelect = (qId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
    setStep((s) => s + 1);
  };

  const resetQuiz = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section className="py-16 bg-[#EDE2D3] dark:bg-[#1B1613] border-y border-[#B98B3E]/25">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Mood Shortcuts */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">Browse by Craving</p>
            <h2 className="font-display text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              Menu Highlights by Mood
            </h2>
            <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2">
              Tap a mood to jump straight to matching vegetarian favourites in our menu.
            </p>
          </div>
          <div className="space-y-2.5">
            {MOOD_PRESETS.map((mood) => (
              <button
                key={mood.id}
                onClick={() => {
                  setActiveMenuCategories(mood.categories);
                  scrollToSection('menu');
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/25 hover:border-[#C4623B] text-left transition-colors cursor-pointer group"
              >
                <div>
                  <p className="text-sm font-semibold text-[#1E1915] dark:text-[#F4ECE1] group-hover:text-[#C4623B] transition-colors">
                    {mood.label}
                  </p>
                  <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">{mood.hint}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#B98B3E] group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Quiz */}
        <div className="lg:col-span-7 rounded-2xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/35 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="font-script text-2xl text-[#B98B3E]">Quick Picker</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                What should I order?
              </h3>
            </div>
            {(step > 0 || isDone) && (
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Start over
              </button>
            )}
          </div>

          {!isDone ? (
            <div>
              <p className="text-xs font-medium text-[#C4623B] mb-2 tabular-nums">
                Question {step + 1} of {QUIZ_QUESTIONS.length}
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#E9DDCB] dark:bg-[#14110F] mb-6 overflow-hidden">
                <div
                  className="h-full bg-[#C4623B] transition-all duration-300"
                  style={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h4 className="font-display text-xl font-semibold text-[#1E1915] dark:text-[#F4ECE1] mb-4">
                {QUIZ_QUESTIONS[step].question}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUIZ_QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelect(QUIZ_QUESTIONS[step].id, opt.value)}
                    className="p-4 rounded-xl border border-[#B98B3E]/35 bg-[#F4ECE1]/60 dark:bg-[#14110F]/60 hover:border-[#C4623B] hover:bg-[#C4623B]/10 text-left text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1] transition-colors cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7]">
                Here are 3 real picks from our menu matched to your craving:
              </p>
              <div className="space-y-3">
                {recommendations.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/25 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <VegMark size="sm" />
                        <p
                          onClick={() => setSelectedItem(item)}
                          className="font-display text-base font-semibold text-[#1E1915] dark:text-[#F4ECE1] truncate cursor-pointer hover:text-[#C4623B]"
                        >
                          {item.name}
                        </p>
                      </div>
                      <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1 pl-5">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-bold text-sm tabular-nums text-[#1E1915] dark:text-[#F4ECE1]">
                        {formatRs(item.price)}
                      </span>
                      <button
                        onClick={(e) =>
                          item.variants ? setSelectedItem(item) : addToCart(item, { event: e })
                        }
                        className="px-3 py-1.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

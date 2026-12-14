import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, X, Tag } from 'lucide-react';
import { NEWS_ARTICLES, NEWS_CATEGORIES } from '../data/hansaiData';

export default function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const filteredArticles =
    selectedCategory === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

  const featuredArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <section id="news" className="py-20 lg:py-28 bg-white border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header & Category Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
              <span className="w-6 h-0.5 bg-hansai-red" />
              <span>News &amp; Healthcare Insights</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-3">
              Editorial Updates &amp; Patient Education.
            </h2>
            <p className="text-base text-hansai-muted leading-relaxed">
              Health guidance, institutional announcements, and preventive education from Hansai
              Medical Center.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-1.5">
            {NEWS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-bold rounded border transition-colors ${
                  selectedCategory === category
                    ? 'bg-hansai-navy text-white border-hansai-navy'
                    : 'bg-hansai-gray text-hansai-text border-hansai-border hover:border-hansai-blue/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Grid */}
        {featuredArticle && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Editorial Lead */}
            <motion.article
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              onClick={() => setActiveArticle(featuredArticle)}
              className={`${
                secondaryArticles.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
              } cursor-pointer group border border-hansai-border rounded overflow-hidden bg-white shadow-sm hover:shadow-editorial transition-all flex flex-col`}
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-hansai-navy">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-hansai-red text-white text-[11px] font-bold uppercase tracking-wider rounded">
                  {featuredArticle.category}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-hansai-muted mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-hansai-blue" />
                      {featuredArticle.datePlaceholder}
                    </span>
                    <span>·</span>
                    <span className="font-semibold text-hansai-blue">
                      {featuredArticle.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-hansai-navy group-hover:text-hansai-blue transition-colors leading-snug mb-3">
                    {featuredArticle.title}
                  </h3>
                  <p className="text-sm text-hansai-muted leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hansai-border flex items-center justify-between text-xs font-bold uppercase tracking-wider text-hansai-navy group-hover:text-hansai-red transition-colors">
                  <span>Read Full Insight</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>

            {/* Secondary Editorial List */}
            {secondaryArticles.length > 0 && (
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {secondaryArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    onClick={() => setActiveArticle(article)}
                    className="cursor-pointer group border border-hansai-border rounded overflow-hidden bg-hansai-gray/50 hover:bg-white hover:shadow-editorial transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-40 overflow-hidden bg-hansai-navy">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-hansai-navy/90 text-white text-[10px] font-bold uppercase tracking-wider rounded">
                          {article.category}
                        </span>
                      </div>

                      <div className="p-5">
                        <p className="text-[11px] text-hansai-muted mb-1.5">
                          {article.datePlaceholder}
                        </p>
                        <h3 className="text-base font-bold text-hansai-navy group-hover:text-hansai-blue transition-colors leading-snug line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-hansai-muted mt-2 leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-4 flex items-center gap-1 text-xs font-bold text-hansai-blue group-hover:text-hansai-red">
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#09264D]/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="bg-white border border-hansai-border rounded max-w-2xl w-full overflow-hidden shadow-editorial-lg max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-64 shrink-0 bg-hansai-navy">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 p-2 bg-white/95 rounded text-hansai-navy hover:bg-white shadow"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto">
                <div className="flex flex-wrap items-center gap-3 text-xs text-hansai-muted mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-hansai-gray border border-hansai-border font-bold text-hansai-navy rounded">
                    <Tag className="w-3 h-3 text-hansai-red" />
                    {activeArticle.category}
                  </span>
                  <span>{activeArticle.datePlaceholder}</span>
                </div>

                <h3 className="text-2xl font-extrabold text-hansai-navy leading-tight mb-5">
                  {activeArticle.title}
                </h3>

                <div className="space-y-4 text-sm sm:text-base text-hansai-text leading-relaxed">
                  {activeArticle.content.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

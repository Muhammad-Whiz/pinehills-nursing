"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Reveal, TextReveal, EASE } from "@/components/motion";
import { NEWS } from "@/lib/site-content";

export function NewsPage() {
  const [featured, ...rest] = NEWS;
  return (
    <>
      <section className="relative overflow-hidden bg-warm-sand text-forest-deep grain dark:bg-forest-deep dark:text-ivory">
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-pine-red"
          >
            <span className="h-px w-12 bg-pine-red/60" />
            News & Journal
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-forest-deep dark:text-ivory"
          >
            Insights &amp; updates from{" "}
            <span className="italic text-pine-red">Pine Hills.</span>
          </motion.h1>
        </div>
      </section>

      <section className="border-t border-t-pine-red/20 bg-ivory py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          {/* Featured */}
          <Reveal>
            <Link
              href={`/news/${featured.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-border/50 border-t-4 border-t-pine-red bg-warm-sand shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg dark:bg-forest-deep lg:grid-cols-2"
            >
              <div className="relative h-72 overflow-hidden lg:h-full">
                { }
                <img
                  src={featured.cover}
                  alt={featured.title}
                  className="h-full w-full object-cover img-editorial transition-transform duration-[1.2s] group-hover:scale-[1.05]"
                />
                <span className="absolute left-5 top-5 rounded-full bg-pine-red px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ivory">
                  Featured
                </span>
              </div>
              <div className="flex flex-col justify-between p-8 md:p-12">
                <div>
                  <div className="flex items-center gap-3 text-xs text-charcoal/70 dark:text-sage/80">
                    <span className="rounded-full bg-pine-red/15 px-3 py-1 font-semibold text-pine-red">
                      {featured.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-pine-red" />
                      {featured.readMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl leading-snug text-forest-deep transition-colors group-hover:text-pine-red dark:text-ivory md:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/70 dark:text-sage/80 md:text-base">
                    {featured.excerpt}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-pine-red">
                  Read the article
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Rest */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <Reveal key={article.slug} delay={i * 0.1}>
                <Link
                  href={`/news/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-botanical-mist shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg dark:bg-forest-emerald"
                >
                  <div className="relative h-52 overflow-hidden">
                    { }
                    <img
                      src={article.cover}
                      alt={article.title}
                      className="h-full w-full object-cover img-editorial transition-transform duration-[1.2s] group-hover:scale-[1.06]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3 text-xs text-charcoal/70 dark:text-sage/80">
                      <span className="rounded-full bg-pine-red/15 px-3 py-1 font-semibold text-pine-red">
                        {article.category}
                      </span>
                      <span>{article.readMinutes} min</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl leading-snug text-forest-deep transition-colors group-hover:text-pine-red dark:text-ivory">
                      {article.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-charcoal/70 dark:text-sage/80">
                      {article.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-pine-red">
                      Read More
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── News Article Page ─── */
export function NewsArticlePage({ article }: { article: (typeof NEWS)[number] }) {
  const others = NEWS.filter((n) => n.slug !== article.slug);
  return (
    <>
      <section className="relative overflow-hidden bg-forest-deep text-ivory grain">
        <div className="absolute inset-0">
          { }
          <img
            src={article.cover}
            alt=""
            className="h-full w-full object-cover opacity-30 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/75 via-forest-deep/85 to-forest-deep" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <Link
            href="/news"
            className="label-xs text-sage/70 transition-colors hover:text-pine-red"
          >
            ← All Articles
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="display-2 mt-6 max-w-3xl text-ivory"
          >
            {article.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="mt-6 flex flex-wrap items-center gap-4 text-sm text-sage/70"
          >
            <span className="rounded-full bg-pine-red/15 px-4 py-1.5 text-xs font-bold text-pine-red">
              {article.category}
            </span>
            <span>{article.readMinutes} min read</span>
            <span>
              {new Date(article.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span>· Pine Hills Editorial</span>
          </motion.div>
        </div>
      </section>

      <article className="bg-soft-linen py-16 dark:bg-forest-pine md:py-24">
        <div className="mx-auto max-w-[820px] px-5 md:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-deep">
              { }
              <img
                src={article.cover}
                alt={article.title}
                className="aspect-[16/9] w-full object-cover img-editorial"
              />
            </div>
          </Reveal>
          <div className="mt-12 space-y-6">
            {article.content.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <Reveal key={i}>
                    <h2 className="pt-6 font-display text-3xl text-forest-deep dark:text-ivory md:text-4xl">
                      {block.text}
                    </h2>
                  </Reveal>
                );
              }
              return (
                <Reveal key={i}>
                  <p className="text-base leading-[1.85] text-charcoal/80 dark:text-sage/80 md:text-lg md:leading-[1.9]">
                    {block.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </article>

      <section className="bg-warm-sand py-16 dark:bg-forest-deep md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-pine-red">Keep Reading</p>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={`/news/${a.slug}`}
                className="group flex items-center gap-6 rounded-2xl border border-border/50 bg-botanical-mist p-5 shadow-apple transition-all duration-500 hover:-translate-y-0.5 hover:shadow-apple-lg dark:bg-forest-emerald"
              >
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                  { }
                  <img
                    src={a.cover}
                    alt={a.title}
                    className="h-full w-full object-cover img-editorial transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="label-xs text-pine-red">{a.category}</p>
                  <p className="mt-1.5 font-display text-xl leading-snug text-forest-deep transition-colors group-hover:text-pine-red dark:text-ivory">
                    {a.title}
                  </p>
                </div>
                <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-pine-red transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

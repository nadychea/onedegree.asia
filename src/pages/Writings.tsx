import React from 'react';
import { SubstackEmbed } from '../components/SubstackEmbed';
import { POSTS } from '../data/content';

export const Writings: React.FC = () => (
  <div className="py-24 md:py-40 animate-fade-in">
    <div className="max-w-content-wide mx-auto px-6">
      <h1 className="font-serif text-6xl md:text-8xl font-bold mb-12 max-w-4xl leading-[0.9] tracking-tight">
        Insights &<br />Analysis
      </h1>
      <p className="text-xl md:text-2xl text-gray-600 mb-24 max-w-3xl leading-relaxed font-light">
        Thoughts on leadership, organizational design, and the psychology of high performance.
      </p>

      <div className="space-y-16 border-t border-black pt-16">
        {POSTS.map(post => (
          <article key={post.id} className="group cursor-pointer grid md:grid-cols-12 gap-8 items-baseline border-b border-gray-100 pb-16 last:border-0">
            <div className="md:col-span-3">
              <span className="text-sm font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">{post.date}</span>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 group-hover:text-gray-600 transition-colors leading-tight">
                {post.title}
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6 max-w-3xl">
                {post.excerpt}
              </p>
              <span className="text-base font-medium underline underline-offset-4 decoration-gray-300 group-hover:decoration-black transition-all">
                Read article →
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>

    <SubstackEmbed />
  </div>
);

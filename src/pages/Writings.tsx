import React from 'react';
import { SubstackEmbed } from '../components/SubstackEmbed';
import { POSTS } from '../data/content';

export const Writings: React.FC = () => (
  <section className="max-w-content-wide mx-auto px-6 py-20 md:py-32 animate-fade-in">
    <h1 className="text-4xl md:text-5xl font-semibold mb-12">Writings</h1>
    <div className="space-y-12">
      {POSTS.map(post => (
        <article key={post.id} className="group cursor-pointer border-b border-gray-200 pb-12 last:border-0">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-3 gap-2">
            <h2 className="text-2xl font-semibold group-hover:text-gray-600 transition">{post.title}</h2>
            <span className="text-sm text-gray-500">{post.date}</span>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">{post.excerpt}</p>
          <span className="text-sm text-gray-500 group-hover:underline">Read more →</span>
        </article>
      ))}
    </div>
    <SubstackEmbed />
  </section>
);

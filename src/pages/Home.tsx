import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { SubstackEmbed } from '../components/SubstackEmbed';
import { TESTIMONIAL, POSTS } from '../data/content';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />

      {/* The Real Problem */}
      <div className="border-t border-black py-12 md:py-32">
        <div className="max-w-content-wide mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-serif text-4xl md:text-7xl font-bold mb-6 md:mb-8 leading-tight">
              Stop Carrying<br />Death.
            </h2>
            <p className="text-lg md:text-2xl text-gray-600 leading-relaxed mb-6 md:mb-8 max-w-2xl font-light">
              You check every box. You lead teams. You close deals. You're "crushing it."
            </p>
            <p className="text-lg md:text-2xl text-gray-600 leading-relaxed mb-8 md:mb-12 max-w-2xl font-light">
              But somewhere between the promotion and the performance review, you stopped being alive. The person who shows up to meetings isn't you—it's the persona you built to survive.
            </p>
            <p className="text-lg md:text-2xl text-gray-900 leading-relaxed mb-8 md:mb-12 max-w-2xl font-normal">
              We don't fix leaders. We dismantle the architecture of pretending.
            </p>
            <Link
              to="/programs"
              className="text-lg font-medium underline underline-offset-8 decoration-1 hover:decoration-2 transition-all"
            >
              See How We Work →
            </Link>
          </div>
        </div>
      </div>

      {/* The One Degree Philosophy */}
      <div className="border-t border-black py-12 md:py-32 bg-gray-50">
        <div className="max-w-content-wide mx-auto px-6">
          <div className="max-w-5xl">
            <p className="text-xs md:text-sm font-bold uppercase tracking-widest mb-6 md:mb-8 text-gray-500">The One Degree Shift</p>
            <h2 className="font-serif text-3xl md:text-6xl font-bold mb-8 md:mb-10 leading-tight max-w-3xl">
              Small moves.<br />Different destination.
            </h2>
            <p className="text-lg md:text-2xl text-gray-600 leading-relaxed mb-6 md:mb-8 max-w-3xl font-light">
              A plane leaving New York for Los Angeles shifts its trajectory by one degree. Invisible at takeoff. In San Diego by landing.
            </p>
            <p className="text-lg md:text-2xl text-gray-600 leading-relaxed max-w-3xl font-light">
              We reject the myth of transformation. We engineer precision: one conversation, one permission, one truth at a time. The shift isn't dramatic—it's surgical.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="border-t border-black py-12 md:py-32">
        <div className="max-w-content-wide mx-auto px-6">
          <blockquote className="font-serif text-3xl md:text-6xl leading-tight mb-8 md:mb-10 max-w-5xl">
            "{TESTIMONIAL.quote}"
          </blockquote>
          <cite className="text-sm md:text-lg text-gray-500 not-italic tracking-wide uppercase">— {TESTIMONIAL.author}</cite>
        </div>
      </div>

      {/* Recent Writings */}
      <div className="border-t border-black py-24 md:py-32 bg-gray-50">
        <div className="max-w-content-wide mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="font-serif text-5xl md:text-7xl font-bold leading-none">Recent<br />Writings</h2>
            <Link
              to="/writings"
              className="text-sm font-medium border-b border-black pb-1 hover:opacity-60 transition-opacity"
            >
              View all
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-16">
            {POSTS.slice(0, 2).map(post => (
              <Link
                key={post.id}
                to="/writings"
                className="cursor-pointer group"
              >
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4 group-hover:text-gray-600 transition leading-tight">
                  {post.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <span className="text-sm font-medium underline underline-offset-4 decoration-gray-300 group-hover:decoration-black transition-all">
                  Read more
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Referral CTA */}
      <div className="border-t border-black py-24 md:py-32">
        <div className="max-w-content mx-auto px-6 text-center">
          <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8">
            Nominate a Leader
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto font-light">
            Know someone carrying death? Someone successful on paper but unlived in practice? Nominate them to The Inner Circle and unlock a complimentary strategy audit.
          </p>
          <Link
            to="/referral"
            className="btn-secondary text-lg px-8 py-4 inline-block"
          >
            Make a Referral
          </Link>
        </div>
      </div>

      <SubstackEmbed />
    </>
  );
};

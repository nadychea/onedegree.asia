import React from 'react';
import { Hero } from '../components/Hero';
import { SubstackEmbed } from '../components/SubstackEmbed';
import { KoompiLogin } from '../components/KoompiLogin';
import { UserProfile } from '../components/UserProfile';
import { useAuth } from '../contexts/AuthContext';
import { TESTIMONIAL, POSTS } from '../data/content';
import { ViewState } from '../types';

interface HomeProps {
  setView: (v: ViewState) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <>
      <Hero setView={setView} />

      {/* Authentication Section */}
      <section className="border-t border-slate-200 py-20 md:py-32">
        <div className="max-w-content mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-slate-900 mb-6">
              Join OneDegree Community
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Connect with a network of leaders and access exclusive coaching resources through KOOMPI's secure authentication.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {isAuthenticated ? (
              <div className="space-y-6">
                <UserProfile />
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-4">
                    You now have full access to all coaching resources and community features.
                  </p>
                  <button
                    onClick={() => setView(ViewState.SERVICES)}
                    className="inline-flex items-center px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors"
                  >
                    Explore Coaching Programs
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <KoompiLogin />

                <div className="grid grid-cols-3 gap-8 text-center pt-8 border-t border-slate-200">
                  <div>
                    <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-slate-900">Secure</p>
                    <p className="text-xs text-slate-600">OAuth 2.0 protected</p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-slate-900">Fast</p>
                    <p className="text-xs text-slate-600">One-click login</p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-slate-900">Private</p>
                    <p className="text-xs text-slate-600">Your data is safe</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Grid - rithy.org inspired */}
      <section className="border-t border-slate-200 py-20 md:py-32">
        <div className="max-w-content-wide mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            {/* Main Services Content */}
            <div className="md:col-span-7 lg:col-span-8">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-8 text-slate-900">
                Transforming
                <br />
                <span className="text-amber-500">Leadership</span>
                <br />
                Dynamics
              </h2>
              <div className="prose prose-lg prose-slate max-w-none">
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
                  Scale creates complexity. Complexity creates friction. We help leadership teams build psychological safety, clarity, and momentum through proven frameworks.
                </p>
              </div>
              <button
                onClick={() => setView(ViewState.SERVICES)}
                className="group inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium text-lg transition-colors"
              >
                Explore Our Programs
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

            {/* Sidebar Stats/Metrics */}
            <div className="md:col-span-5 lg:col-span-4 space-y-8">
              <div className="border-t-2 border-slate-200 pt-8">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">Impact Metrics</p>
                <div className="space-y-6">
                  <div>
                    <p className="text-3xl font-display font-medium text-slate-900 mb-1">87%</p>
                    <p className="text-sm text-slate-600">Leaders report improved team alignment</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-medium text-slate-900 mb-1">3.2x</p>
                    <p className="text-sm text-slate-600">Average ROI within 6 months</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-medium text-slate-900 mb-1">12mo</p>
                    <p className="text-sm text-slate-600">Typical engagement timeline</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Grid */}
      <section className="border-t border-slate-200 bg-amber-50 py-20 md:py-32">
        <div className="max-w-content-wide mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-2">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-700">Testimonial</p>
            </div>
            <div className="md:col-span-8">
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-serif leading-tight mb-8 text-slate-900">
                "{TESTIMONIAL.quote}"
              </blockquote>
              <cite className="text-sm font-sans text-slate-600 not-italic">
                — {TESTIMONIAL.author}
              </cite>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-white font-serif text-xl">
                "
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Writings Grid */}
      <section className="border-t border-slate-200 py-20 md:py-32">
        <div className="max-w-content-wide mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-12 lg:col-span-8">
              <div className="flex justify-between items-center mb-12">
                <h2 className="font-serif text-3xl md:text-4xl font-medium text-slate-900">
                  Recent Writings
                </h2>
                <button
                  onClick={() => setView(ViewState.WRITINGS)}
                  className="group inline-flex items-center gap-2 text-sm font-mono text-slate-500 hover:text-slate-900 transition-colors"
                >
                  View all
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                {POSTS.slice(0, 2).map((post, index) => (
                  <article
                    key={post.id}
                    onClick={() => setView(ViewState.WRITINGS)}
                    className="group cursor-pointer border-t-2 border-slate-200 pt-8 hover:border-amber-500 transition-colors"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                        Article {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="font-mono text-xs text-slate-500">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-medium mb-4 group-hover:text-amber-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-mono text-amber-600 group-hover:text-amber-700 transition-colors">
                      Continue Reading
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Writing Stats Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <div className="border-t-2 border-slate-200 pt-8">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">Writing Archive</p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-sans text-slate-600">Total Articles</span>
                    <span className="text-sm font-mono text-slate-900">24</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-sans text-slate-600">Topics Covered</span>
                    <span className="text-sm font-mono text-slate-900">8</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-sans text-slate-600">Last Updated</span>
                    <span className="text-sm font-mono text-slate-900">This week</span>
                  </div>
                </div>
              </div>

              <div className="border-t-2 border-slate-200 pt-8">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">Popular Topics</p>
                <div className="flex flex-wrap gap-2">
                  {['Leadership', 'AI Strategy', 'Team Culture', 'Scaling', 'Decision Making'].map(topic => (
                    <span
                      key={topic}
                      className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-mono rounded-full hover:bg-amber-200 transition-colors cursor-pointer"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral CTA */}
      <section className="border-t border-slate-200 bg-slate-900 py-20 md:py-32">
        <div className="max-w-content mx-auto px-6">
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-8">
              Know a Leader Who
              <br />
              <span className="text-amber-500">Could Benefit?</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Refer exceptional leaders to OneDegree and unlock exclusive strategy sessions for your team.
            </p>
            <button
              onClick={() => setView(ViewState.REFERRAL)}
              className="inline-flex items-center justify-center px-12 py-5 bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors text-lg"
            >
              Make a Referral
            </button>
          </div>
        </div>
      </section>

      <SubstackEmbed />
    </>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';

export const Programs: React.FC = () => (
  <div className="py-12 md:py-40 animate-fade-in">
    <div className="max-w-content-wide mx-auto px-6">
      <h1 className="font-serif text-5xl md:text-8xl font-bold mb-8 md:mb-12 max-w-4xl leading-[0.9] tracking-tight">
        Programs
      </h1>
      <p className="text-lg md:text-2xl text-gray-600 mb-12 max-w-3xl leading-relaxed font-light">
        We serve two types of leaders: those ready to stop pretending (individuals) and those ready to rebuild how teams operate (organizations). Small moves. Different destination.
      </p>

      {/* Anchor Navigation */}
      <div className="flex flex-wrap gap-4 mb-24 text-sm font-bold uppercase tracking-widest text-gray-400">
        <a href="#individual" className="hover:text-black transition-colors">Individual</a>
        <span>/</span>
        <a href="#corporate" className="hover:text-black transition-colors">Corporate</a>
        <span>/</span>
        <a href="#executive" className="hover:text-black transition-colors">Executive</a>
      </div>

      {/* Flagship: Self-Leadership Accelerator */}
      <section id="individual" className="border-t border-black pt-16 mb-24 scroll-mt-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-500">Flagship Program</div>
            <div className="text-2xl font-bold mb-2">$50</div>
            <div className="text-sm text-gray-500">Founding Member Rate</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight">
              The Self-Leadership<br />Accelerator
            </h2>
            <p className="text-xl text-gray-900 mb-6 leading-relaxed font-medium max-w-2xl">
              Stop carrying death. Start living—one degree at a time.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl">
              This isn't a course. It's not therapy. It's a 4-week cohort-based excavation of the performance persona that's keeping you successful and unlived. You'll map the architecture of your true self, metabolize unspoken truths, and engineer a single irreversible action that makes sliding back structurally impossible.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
              Live sessions + Daily embodied practices. No fluff. No intellectual masturbation. Just precision.
            </p>

            <div className="space-y-6 mb-12">
              <div className="border-l-2 border-black pl-6">
                <div className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Week 01: The Excavation</div>
                <h3 className="font-serif text-2xl font-bold mb-2">Essence & Identity</h3>
                <p className="text-gray-600 leading-relaxed">
                  We dismantle the 'Performance Persona'—the version of you engineered to succeed at the cost of being alive. You will map the architecture of your true self and locate where power is leaking.
                </p>
              </div>

              <div className="border-l-2 border-black pl-6">
                <div className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Week 02: The Blueprint</div>
                <h3 className="font-serif text-2xl font-bold mb-2">Radical Hope & Desire</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your desire is not noise—it's your operating system revealing what it was built for. We architect a 24-month vision that doesn't negotiate with fear.
                </p>
              </div>

              <div className="border-l-2 border-black pl-6">
                <div className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Week 03: The Transmission</div>
                <h3 className="font-serif text-2xl font-bold mb-2">Voice & Courage</h3>
                <p className="text-gray-600 leading-relaxed">
                  The truth you're not saying is eating you from the inside. We facilitate the metabolization of unspoken words so they stop poisoning your presence.
                </p>
              </div>

              <div className="border-l-2 border-black pl-6">
                <div className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Week 04: The One Degree Shift</div>
                <h3 className="font-serif text-2xl font-bold mb-2">Integration & Irreversible Action</h3>
                <p className="text-gray-600 leading-relaxed">
                  Insight without instinct is intellectual masturbation. We engineer a single move—one degree—that makes returning to your old self structurally impossible.
                </p>
              </div>
            </div>

            <Link
              to="/lifetime-deal"
              className="btn-primary text-white px-8 py-4 inline-block"
            >
              Apply for Next Cohort
            </Link>
          </div>
        </div>
      </section>

      {/* Corporate Solutions (80% of Business) */}
      <section id="corporate" className="border-t border-black pt-16 mb-24 scroll-mt-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-500">For Organizations</div>
            <div className="text-sm text-gray-500 italic">80% of our work</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Corporate<br />Solutions
            </h2>
            <p className="text-xl text-gray-900 mb-6 leading-relaxed font-medium max-w-2xl">
              Strategic facilitation for leadership teams who stopped pretending alignment exists.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
              We architect the conditions for truth-telling. Executive offsites, strategic culture design, and team realignment. No bullshit trust falls. No corporate theater. We facilitate the conversations your team is avoiding—and turn them into structural advantage.
            </p>
            <ul className="space-y-4 mb-12 text-lg text-gray-800">
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>Executive offsites & strategic alignment (no PowerPoint performatives)</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>Leadership development programs (embodied courage, not competency frameworks)</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>Conflict facilitation & team dynamics (metabolizing what's stuck)</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>Culture architecture & change management (engineering the conditions for truth)</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="btn-primary text-white px-8 py-4 inline-block"
            >
              Inquire for Enterprise
            </Link>
          </div>
        </div>
      </section>

      {/* Executive Portfolio (High-Ticket 1:1) */}
      <section id="executive" className="border-t border-black pt-16 mb-24 scroll-mt-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-500">For C-Suite</div>
            <div className="text-sm text-gray-500 italic">Max 5 active clients</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Executive<br />Partnership
            </h2>
            <p className="text-xl text-gray-900 mb-6 leading-relaxed font-medium max-w-2xl">
              Bespoke strategic partnership for leaders navigating high-stakes transitions.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
              This is not coaching—it's partnership. You're a CEO, Founder, or C-Suite executive facing a decision with irreversible consequences. We provide political mapping, stakeholder navigation, and legacy definition. Limited availability. High-touch. High-stakes.
            </p>
            <ul className="space-y-4 mb-12 text-lg text-gray-800">
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>1:1 strategic sounding board (political mapping, legacy definition)</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>High-stakes decision navigation (board dynamics, founder transitions)</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-black mt-1.5 text-xs">●</span>
                <span>Executive presence & voice engineering (how you show up is how they follow)</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="btn-secondary text-white px-8 py-4 inline-block"
            >
              Apply for Waiting List
            </Link>
          </div>
        </div>
      </section>

      {/* The Manager's Playbook */}
      <section className="border-t border-black pt-16">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-500">For Emerging Managers</div>
            <div className="text-sm text-gray-500">2-day intensive</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight">
              The Manager's<br />Playbook
            </h2>
            <p className="text-xl text-gray-900 mb-6 leading-relaxed font-medium max-w-2xl">
              From individual contributor to manager without losing yourself.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
              You got promoted because you shipped. Now they want you to lead. We facilitate the transition from "me" to "we" without sacrificing the edge that made you valuable in the first place. Two days. High-density. Zero theory.
            </p>
            <Link
              to="/contact"
              className="btn-primary text-white px-8 py-4 inline-block"
            >
              Inquire About Next Cohort
            </Link>
          </div>
        </div>
      </section>
    </div>
  </div>
);

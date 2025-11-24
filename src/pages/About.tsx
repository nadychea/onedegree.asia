import React from 'react';

export const About: React.FC = () => (
  <div className="py-20 md:py-32 animate-fade-in">
    <section className="max-w-content mx-auto px-6 mb-24">
      <h1 className="text-4xl md:text-5xl font-semibold mb-8">The OneDegree Approach</h1>
      <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
        <p className="text-xl italic text-gray-900">
          "Greatness is not a function of circumstance. It is largely a matter of conscious choice and discipline."
        </p>
        <p>
          Most organizations try to overhaul their entire structure overnight. This creates trauma, resistance, and eventual regression. We take a different approach. We are precision architects of human behavior.
        </p>
        <p>
          In navigation, a deviation of one degree seems insignificant at the start. Over a mile, you miss by inches. Over an ocean, you miss by a continent.
        </p>
        <p>
          We identify the subtle, systemic patterns—the "one degree" deviations—that are silently sabotaging your team's potential. By correcting the course at the source, we achieve exponential results over time.
        </p>
      </div>
    </section>

    <section className="border-t border-gray-200 py-16">
      <div className="max-w-content-wide mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-12">Our Process</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="text-3xl font-light text-gray-300 mb-4">01</div>
            <h3 className="text-lg font-semibold mb-3">Diagnostic Inquiry</h3>
            <p className="text-gray-600 leading-relaxed">
              We bypass surface-level symptoms to find the root cause of friction in your leadership dynamic.
            </p>
          </div>
          <div>
            <div className="text-3xl font-light text-gray-300 mb-4">02</div>
            <h3 className="text-lg font-semibold mb-3">Strategic Facilitation</h3>
            <p className="text-gray-600 leading-relaxed">
              We design high-stakes containers where truthful conversations happen. This is where alignment is forged.
            </p>
          </div>
          <div>
            <div className="text-3xl font-light text-gray-300 mb-4">03</div>
            <h3 className="text-lg font-semibold mb-3">Systemic Integration</h3>
            <p className="text-gray-600 leading-relaxed">
              We don't just leave you with a plan. We help you architect the habits that make the new direction permanent.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

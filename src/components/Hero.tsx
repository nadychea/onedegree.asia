import React from 'react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <section className="py-12 md:py-40 max-w-content-wide mx-auto px-6">
      <div className="max-w-5xl">
        <h1 className="font-serif text-5xl md:text-9xl font-bold leading-[0.9] mb-8 md:mb-12 text-black tracking-tight">
          Architecting<br />
          Human Intelligence<br />
          for the AI Era.
        </h1>
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-end justify-between border-t border-black pt-8">
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
            You're successful on paper. But the version of you that shows up to lead? That's not you. That's the performance. We facilitate the one degree shift.
          </p>
          <Link
            to="/programs"
            className="btn-primary whitespace-nowrap text-white px-8 py-4 inline-block w-full md:w-auto text-center"
          >
            View Programs
          </Link>
        </div>
      </div>
    </section>
  );
};

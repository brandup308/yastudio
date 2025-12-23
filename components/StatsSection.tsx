import React from 'react';

interface Stat {
  label: string;
  value: string;
}

const StatsSection: React.FC = () => {
  const stats: Stat[] = [
    {
      label: "Projects Completed",
      value: "150+"
    },
    {
      label: "Happy Clients",
      value: "98%"
    },
    {
      label: "Years of Experience",
      value: "8+"
    }
  ];

  return (
    <section className="py-16 md:py-24 px-8 bg-slate-900/40">
      <div className="mx-auto max-w-7xl">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
          {stats.map((stat, index) => (
            <div key={index} className="mx-auto flex max-w-xs flex-col gap-y-4 group">
              <dt className="text-base md:text-lg text-gray-400 group-hover:text-teal-400 transition-colors duration-300">
                {stat.label}
              </dt>
              <dd className="order-first text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white group-hover:text-teal-400 transition-colors duration-300">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default StatsSection;

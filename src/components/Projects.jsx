import React, { useState } from 'react';

const projects = [
  {
    title: 'Venocare',
    description:
      'A web-based classifier for staging and determining the severity of Chronic Venous Insufficiency (CVI). Integrates a modern frontend with Python-based backend intelligence to aid rapid clinical diagnosis and assessment.',
    link: 'https://github.com/tanviedev/venocare',
    category: 'Health AI'
  },
  {
    title: 'AaveV2-BehavIQ',
    description:
      'An advanced analytics tool leveraging ML and statistical methods to cluster and score behaviors of Aave V2 DeFi wallets. Delivers in-depth visual analysis and AI-driven credit risk profiling.',
    link: 'https://github.com/tanviedev/AaveV2-BehavIQ',
    category: 'Blockchain AI'
  },
  {
    title: 'EngageLoop-ECLearnix',
    description:
      'A React-powered e-learning platform engineered to boost student engagement in virtual classrooms through interactive toolsets, analytics, and UX-focused design.',
    link: 'https://github.com/tanviedev/ECLearnix-EngageLoop',
    category: 'Edtech'
  },
  {
    title: 'AuraFolio',
    description:
      'A modern, highly-customizable portfolio template for developers and designers. Emphasizes clean layouts, responsive design, and easy integration for creative professionals.',
    link: 'https://github.com/tanviedev/AuraFolio',
    category: 'Frontend'
  }
];

const categories = ['All', ...new Set(projects.map(p => p.category))];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="tw-p-10 tw-bg-lightred tw-dark:tw-bg-pucered tw-text-pucered tw-dark:tw-text-champagne">
      <h2 className="tw-text-3xl tw-font-semibold tw-mb-6 tw-text-rosegold tw-text-center">Projects</h2>
      <div className="tw-flex tw-justify-center tw-mb-4 tw-space-x-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`tw-px-4 tw-py-2 tw-rounded ${
              filter === cat
                ? 'tw-bg-rosegold tw-text-champagne'
                : 'tw-bg-champagne tw-text-rosegold'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6 tw-max-w-5xl tw-mx-auto">
        {filtered.map(({ title, description, link }) => (
          <div key={title} className="tw-border-2 tw-border-rosegold tw-rounded tw-p-4 tw-shadow-md tw-bg-champagne tw-dark:tw-bg-rackley">
            <h3 className="tw-text-xl tw-font-bold tw-mb-2 tw-text-rosegold">{title}</h3>
            <p className="tw-mb-3">{description}</p>
            <a href={link} target="_blank" rel="noopener noreferrer" className="tw-text-rackley hover:tw-underline">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

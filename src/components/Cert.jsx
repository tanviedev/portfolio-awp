import React from 'react';

const certificates = [
  {
    title: "Foundations of Prompt Engineering",
    issuer: "AWS Training and Certifications",
    year: "2025",
    link: "https://www.linkedin.com/learning/foundations-of-prompt-engineering"
  },
  {
    title: "LangChain - Develop LLM powered applications with Langchain",
    issuer: "Udemy",
    year: "2025",
    link: "https://www.udemy.com/course/langchain/"
  },
  {
    title: "Machine Learning Projects with Real-World Data",
    issuer: "Personal Project",
    year: "2024",
    link: "https://github.com/tanviedev"
  },
  // Add more certificates or achievements here as needed
];

const Certificates = () => (
  <section className="tw-p-10 tw-bg-lightred tw-dark:tw-bg-pucered tw-text-pucered tw-dark:tw-text-champagne tw-text-center">
    <h2 className="tw-text-3xl tw-font-semibold tw-mb-6 tw-text-rosegold">Certificates & Achievements</h2>
    <div className="tw-max-w-4xl tw-mx-auto tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6">
      {certificates.map(({ title, issuer, year, link }) => (
        <div key={title} className="tw-bg-champagne tw-dark:tw-bg-rackley tw-p-4 tw-rounded tw-shadow-md tw-text-left">
          <h3 className="tw-text-xl tw-font-semibold tw-mb-2">{title}</h3>
          <p className="tw-mb-1">{issuer} - {year}</p>
          <a href={link} target="_blank" rel="noopener noreferrer" className="tw-text-rosegold hover:tw-underline">
            See Certificate
          </a>
        </div>
      ))}
    </div>
  </section>
);

export default Certificates;

import React from 'react';

const skills = [
  'Python', 'Machine Learning', 'Deep Learning',
  'React', 'JavaScript', 'Data Science',
  'AI Modeling', 'Natural Language Processing',
  'TensorFlow', 'Pandas', 'Scikit-learn'
];

const Skills = () => (
  <section id="skills" className="tw-p-10 tw-bg-champagne tw-dark:tw-bg-pucered tw-text-pucered tw-dark:tw-text-champagne tw-text-center">
    <h2 className="tw-text-3xl tw-font-semibold tw-mb-6 tw-text-rosegold">Skills</h2>
    <ul className="tw-flex tw-flex-wrap tw-justify-center tw-gap-4">
      {skills.map(skill => (
        <li key={skill} className="tw-bg-rosegold tw-text-champagne tw-px-4 tw-py-2 tw-rounded tw-shadow-md">
          {skill}
        </li>
      ))}
    </ul>
  </section>
);

export default Skills;

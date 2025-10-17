import React from 'react';

const testimonials = [
  { 
    name: 'Prof. R. Sharma',
    text: 'Tanvi is a highly motivated AI & ML student with exceptional analytical skills and a great passion for leveraging technology to solve real-world problems.' 
  },
  { 
    name: 'Mentor - Machine Learning Bootcamp',
    text: 'Tanvi demonstrated strong project management and coding abilities, effectively applying machine learning algorithms in practical scenarios.' 
  },
  { 
    name: 'Project Collaborator',
    text: 'Collaborating with Tanvi on the Venocare AI classifier project was a pleasure due to her dedication, technical expertise, and teamwork skills.' 
  },
];

const Testimonials = () => (
  <section id="testimonials" className="tw-p-10 tw-bg-lightred tw-text-pucered tw-dark:tw-bg-pucered tw-dark:tw-text-champagne tw-text-center">
    <h2 className="tw-text-3xl tw-font-semibold tw-mb-6 tw-text-rosegold">Testimonials</h2>
    <div className="tw-max-w-3xl tw-mx-auto">
      {testimonials.map(({ name, text }) => (
        <blockquote key={name} className="tw-mb-6 tw-p-4 tw-border-l-4 tw-border-rosegold tw-bg-champagne tw-dark:tw-bg-rackley">
          <p className="tw-text-lg italic">"{text}"</p>
          <footer className="tw-mt-2 tw-font-bold">{name}</footer>
        </blockquote>
      ))}
    </div>
  </section>
);

export default Testimonials;

import React from 'react';
import { motion } from 'framer-motion';
import profileImage from '../assets/tnv.jpg';

const About = () => (
  <motion.section
    id="about"
    className="tw-p-10 tw-text-center tw-bg-champagne tw-dark:tw-bg-rackley tw-text-pucered tw-dark:tw-text-champagne min-tw-h-screen"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <img
      src={profileImage}
      alt="Tanvi Takle"
      className="tw-mx-auto tw-w-40 tw-h-40 tw-object-cover tw-rounded-full tw-mb-6 tw-border-4 tw-border-lightred"
    />
    <h1 className="tw-text-4xl tw-font-bold tw-mb-6 tw-text-rosegold">Hi, Tanvi Takle this side!</h1>
    <p className="tw-text-xl tw-font-semibold tw-mb-4">
      Computer Engineering Student | AI & ML Enthusiast
    </p>
    <p className="tw-text-lg max-tw-w-2xl tw-mx-auto">
      Passionate about leveraging technology to shape a smarter world, I am pursuing my B.Tech in Computer Engineering with a focus on Artificial Intelligence and Machine Learning. My academic journey is driven by curiosity and creativity, with hands-on projects spanning deep learning, natural language processing, and intelligent automation.
    </p>
    <p className="tw-mt-6 tw-text-lg">
      I thrive in collaborative environments and aim to merge theory with impactful real-world solutions. Explore my projects to discover how I turn innovation into action!
    </p>
  </motion.section>
);

export default About;

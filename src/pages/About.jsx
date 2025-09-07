import React from 'react'
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className="container top-14 left-0 mx-auto px-2 py-8 sm:px-[7%] ">

      {/* <div
      className="relative bg-cover h-screen w-full flex items-center justify-center"
      style={{ backgroundImage: "url('src/assets/backgroundimage.jpg')" }}
    >
      <motion.h1
        className="text-4xl font-bold text-white drop-shadow-lg"
        initial={{ opacity: 0, y: 50 }} // Start 50px down and invisible
        animate={{ opacity: 1, y: 0 }}   // Animate to full opacity and original position
        transition={{ duration: 0.8 }}  // Animation duration
      >
        Your AI-Powered Health Companion
      </motion.h1>
    </div>     */}

    <motion.div
  className="relative h-screen w-full flex items-center justify-center "
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1.5 }}
>
  {/* Background image */}
  <motion.div
    className="absolute top-0 mt-8   left-0 w-full h-full bg-cover bg-center"
    style={{ backgroundImage: "url('src/assets/backgroundimage10.jpg')" }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5 }}
  />

  {/* Content */}
  <div className="relative text-center z-10">
    <motion.h1
      className="text-4xl font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-lg"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      Your AI-Powered Health <br /> Companion
    </motion.h1>

    <motion.p
      className="text-xl text-white mt-4 drop-shadow-md"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      Personalized insights, proactive care, and a healthier you.
    </motion.p>
  </div>
</motion.div>



      {/* Section 1: What is HealthBot? */}
      <section className="mb-16 mt-16">
      <div className="relative border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col md:flex-row items-center gap-8 group">
        
        {/* Section Title */}
        <motion.h2
          className="absolute top-6 left-1/2 -translate-x-1/2 text-4xl font-bold text-center text-blue-700 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What is HealthBot?
        </motion.h2>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center gap-8 mt-16">
          
          {/* Text */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="flex flex-col text-justify pt-12 text-lg text-gray-700 leading-relaxed group-hover:text-blue-500 transition-colors duration-300">
              HealthBot is your personal, AI-powered health companion, designed to provide instant and accurate health information, answer your medical queries, and offer personalized wellness advice 24/7. Built on cutting-edge natural language processing, HealthBot aims to demystify health complexities and make reliable health guidance accessible to everyone, everywhere. From understanding symptoms to finding lifestyle tips, HealthBot is here to support your journey towards better health.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
  className="md:w-1/2 flex justify-center"
  initial={{ opacity: 0, x: 50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, delay: 0.4 }}
>
  <motion.img
    src={assets.Introductionhb}
    alt="HealthBot Introduction"
    className="rounded-md shadow-sm max-w-full h-70"
    whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
  />
</motion.div>
        </div>
      </div>
    </section>

      {/* Section 2: Why it Exists? (Mission & Vision) */}
      <section className="mb-16 bg-blue-50 py-12 px-8 rounded-lg">
        <motion.h2
          className="text-4xl font-bold text-center text-blue-700 mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why HealthBot Exists?
        </motion.h2>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div
            className="md:w-1/2 flex justify-center order-2 md:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Image for Section 2 */}
            <motion.img
                src={assets.vision}
                alt="HealthBot Mission and Vision"
                className="rounded-lg shadow-xl max-w-full w-80 h-80 h-auto"
                whileHover={{ scale: 1.05, rotate: 2, boxShadow: "0px 15px 25px rgba(0,0,0,0.3)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
          </motion.div>
          <motion.div
            className="md:w-1/2 order-1 md:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-3xl font-semibold text-blue-600 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              To empower individuals with readily available, reliable, and understandable health information, fostering a proactive approach to personal well-being. We aim to bridge the gap between complex medical knowledge and everyday health decisions.
            </p>
            <h3 className="text-3xl font-semibold text-blue-600 mb-4">Our Vision</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              A world where everyone has immediate access to personalized health guidance, leading to more informed choices and healthier lives, irrespective of their location or socio-economic background.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Technology Behind It */}
      <section className="mb-16">
        <motion.h2
          className="text-4xl font-bold text-center text-blue-700 mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technology Behind It
        </motion.h2>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              HealthBot is powered by a sophisticated blend of Artificial Intelligence and Machine Learning algorithms. We leverage advanced Natural Language Processing (NLP) to understand your queries accurately and provide contextually relevant answers. Our system integrates with vast, verified medical databases and constantly learns from new information, ensuring that the advice you receive is both current and credible. This robust technological foundation allows HealthBot to handle a wide range of health topics with precision and speed.
            </p>
          </motion.div>
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Image for Section 3 */}
            <img
            src={assets.technologybehind}
            alt="HealthBot Technology"
            className="rounded-lg shadow-xl max-w-full w-80 h-80 h-auto 
                        transform transition-transform duration-300 hover:scale-105 hover:rotate-2 hover:shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Section 4: Team/Developers (Optional) */}
      <section className="mb-16 bg-gray-50 py-12 px-8 rounded-lg text-center">
        <motion.h2
          className="text-4xl font-bold text-center text-blue-700 mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Dedicated Team
        </motion.h2>
        <motion.p
          className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          HealthBot is the result of passionate work by a dedicated team of AI engineers, medical experts, and user experience designers. We are committed to continuous innovation and improving global health accessibility.
        </motion.p>
        {/* Optional: Add team member cards with photos and short bios here */}
        <div className="flex flex-wrap justify-center gap-8 mt-12">
            {/* Example Team Member Card */}
            <motion.div
                className="w-64 bg-white rounded-lg shadow-lg p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <img src={assets.aiengineers1} alt="Team Member 1" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                <h4 className="text-xl font-semibold text-gray-800">Christopher Nolan</h4>
                <p className="text-blue-600">Lead AI Engineer</p>
            </motion.div>
                <motion.div
                className="w-64 bg-white rounded-lg shadow-lg p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <img src={assets.aiengineers2} alt="Team Member 2" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                <h4 className="text-xl font-semibold text-gray-800">Natalie Portman</h4>
                <p className="text-blue-600">Medical Advisor</p>
            </motion.div>

            <motion.div
                className="w-64 bg-white rounded-lg shadow-lg p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <img src={assets.aiengineers3} alt="Team Member 2" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                <h4 className="text-xl font-semibold text-gray-800">Cillian Murphy</h4>
                <p className="text-blue-600">Medical Advisor</p>
            </motion.div>

            
            {/* Add more team members as needed */}
        </div>
      </section>
    </div>
  )
}

export default About

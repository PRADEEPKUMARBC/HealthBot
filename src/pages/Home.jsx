// import React from 'react';
// import Header from '../components/Header';
// import Navbar from '../components/Navbar';
// import FeatureSection from '../components/FeatureSection';
// import KeyFeatureSection from '../components/KeyFeatureSection';
// import HowItWorks from '../components/HowItWorks';

// const Home = () => {
//   return (
//     <div className="flex flex-col min-h-screen w-full">
      

//       {/* Header Section */}
//       <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
//         <Header />
//       </section>

//       {/* Feature Section */}
//       <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-8">
//         <FeatureSection />
//       </section>

//       {/* Key Features Section */}
//       <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-8 bg-gray-50">
//         <KeyFeatureSection />
//       </section>

//       {/* How It Works Section */}
//       <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-8">
//         <HowItWorks />
//       </section>
//     </div>
//   );
// };

// export default Home;

import React from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import FeatureSection from '../components/FeatureSection';
import KeyFeatureSection from '../components/KeyFeatureSection';
import HowItWorks from '../components/HowItWorks';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">
      {/* Navbar */}
      <Navbar />

      {/* Header Section */}
      <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
        <Header />
      </section>

      {/* Feature Section */}
      <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-12">
        <FeatureSection />
      </section>

      {/* Key Features Section */}
      <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-12 bg-gray-50">
        <KeyFeatureSection />
      </section>

      {/* How It Works Section */}
      <section className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-12">
        <HowItWorks />
      </section>
    </div>
  );
};

export default Home;

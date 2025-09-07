// Contact.jsx
import React, { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [statusText, setStatusText] = useState("");

  useEffect(() => {
    function updateHoursStatus() {
      const now = new Date();
      const dayOfWeek = now.getDay();
      const currentHour = now.getHours();

      const businessHours = {
        days: [1, 2, 3, 4, 5], // Monday - Friday
        openTime: 9,
        closeTime: 17,
      };

      const isOpenDay = businessHours.days.includes(dayOfWeek);
      const isOpenTime =
        currentHour >= businessHours.openTime &&
        currentHour < businessHours.closeTime;

      if (isOpenDay && isOpenTime) {
        setIsOpen(true);
        setStatusText("We're Open! (9:00 AM - 5:00 PM EST)");
      } else {
        setIsOpen(false);

        let nextOpenTime = new Date(now);
        nextOpenTime.setHours(businessHours.openTime, 0, 0, 0);

        while (
          !businessHours.days.includes(nextOpenTime.getDay()) ||
          (nextOpenTime.getDay() === dayOfWeek &&
            currentHour >= businessHours.closeTime)
        ) {
          nextOpenTime.setDate(nextOpenTime.getDate() + 1);
        }

        const diffMs = nextOpenTime - now;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffMinutes = Math.floor(
          (diffMs % (1000 * 60 * 60)) / (1000 * 60)
        );

        setStatusText(
          diffMs <= 0
            ? "We're Closed."
            : `We're Closed. Reopens in ${diffHours}h ${diffMinutes}m`
        );
      }
    }

    updateHoursStatus();
    const interval = setInterval(updateHoursStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          className="text-4xl font-bold mb-2 text-gray-900"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Stay Connected & Get In Touch
        </motion.h2>

        <motion.p
          className="text-lg text-gray-600 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          We're here to help you through your preferred channel.
        </motion.p>

        {/* Hours of Operation */}
        <motion.div
          className="flex items-center justify-center gap-3 bg-gray-100 rounded-full px-6 py-3 mb-12 max-w-md mx-auto font-semibold text-gray-800 shadow"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <span
            className={`w-3 h-3 rounded-full ${
              isOpen
                ? "bg-green-500 shadow-[0_0_10px_#22c55e]"
                : "bg-red-500 shadow-[0_0_10px_#ef4444]"
            }`}
          ></span>
          <span>{statusText}</span>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {/* Phone */}
          <motion.div
            className="bg-white text-gray-800 rounded-xl shadow-lg p-6 hover:scale-105 transition transform"
            variants={{ hidden: { y: 50, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
          >
            <Phone className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="text-xl font-semibold">Phone Support</h3>
            <p className="text-sm text-gray-500 mb-3">
              For urgent matters, talk to a human.
            </p>
            <p className="text-sm font-medium">Call Us:</p>
            <a href="tel:+1800555TECH" className="block text-lg font-normal">
              6361736795
            </a>
            <p className="text-xs text-gray-500">
              Available during business hours.
            </p>
            <button
              onClick={() => (window.location.href = "tel:+1800555TECH")}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700"
            >
              Call Now
            </button>
          </motion.div>

          {/* Email */}
          <motion.div
            className="bg-white text-gray-800 rounded-xl shadow-lg p-6 hover:scale-105 transition transform"
            variants={{ hidden: { y: 50, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
          >
            <Mail className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="text-xl font-semibold">Email Support</h3>
            <p className="text-sm text-gray-500 mb-3">
              For detailed inquiries & less urgent issues.
            </p>
            <p className="text-sm font-medium">Send an Email:</p>
            <a
              href="mailto:support@aitech.com"
              className="block text-lg font-normal"
            >
              pradeepkumarbc138@gmail.com
            </a>
            <p className="text-xs text-gray-500">
              We aim to respond within 24-48 hours.
            </p>
            <button
              onClick={() => window.open("mailto:support@aitech.com", "_blank")}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700"
            >
              Compose Email
            </button>
          </motion.div>

          {/* Address */}
          <motion.div
            className="bg-white text-gray-800 rounded-xl shadow-lg p-6 hover:scale-105 transition transform"
            variants={{ hidden: { y: 50, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
          >
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="text-xl font-semibold">Our Office</h3>
            <p className="text-sm text-gray-500 mb-3">
              Visit us or send mail (by appointment).
            </p>
            <p className="text-sm font-medium">Find Us At:</p>
            <address className="not-italic">
              Budhal Road SPS Nagar <br />
              Davanagere 577053 <br />
              Karnataka India
            </address>
            <a
              href="https://www.google.com/maps/place/SC+%7C+ST+POST+MATRIC+BOYS+HOSTEL./@14.4854163,75.9071256,17z/data=!3m1!4b1!4m6!3m5!1s0x3bba25ba6f887a0d:0x73896fc15e190a46!8m2!3d14.4854112!4d75.911739!16s%2Fg%2F11sf0mslvx?entry=ttu&g_ep=EgoyMDI1MDkwMy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:underline mt-2"
            >
              View on Map <ExternalLink className="ml-1 w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h4 className="text-2xl font-bold mb-4 text-gray-900">
            Follow Us Online:
          </h4>
          <div className="flex justify-center gap-6 mb-4">
            <a
              href="https://x.com/BcPradeep11056?s=09"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-blue-500 transition"
            >
              <Twitter />
            </a>
            <a
              href="https://www.linkedin.com/in/pradeepkumar-b-c-355801312?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-blue-700 transition"
            >
              <Linkedin />
            </a>
            <a
              href="https://youtube.com/@code-quests5e?si=WkcGpC6Mw9bNmaki"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-blue-600 transition"
            >
              <Youtube />
            </a>
            <a
              href="https://www.instagram.com/aitech_official"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-pink-500 transition"
            >
              <Instagram />
            </a>
          </div>
          <p className="text-sm text-gray-600">
            For quick help, tweet us at{" "}
            <a
              href="https://twitter.com/aitech_support"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              @aitech_support
            </a>{" "}
            or message our{" "}
            <a
              href="https://www.facebook.com/aitechsupport"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Facebook Support Page
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

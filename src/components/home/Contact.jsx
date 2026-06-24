'use client';

import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const formRef = useRef();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();

    setLoading(true);
    setSuccess('');

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      );

      setSuccess('Message sent successfully!');
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setSuccess('Failed to send message!');
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="pb-20 lg:pb-30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-red-500 uppercase tracking-[4px] text-sm mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Work Together
          </h2>
        </motion.div>

        <div className="flex lg:flex-row flex-col gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-red-500/20 bg-zinc-900/50 p-8 overflow-hidden flex-1"
          >
            <div className="absolute inset-0 bg-red-500/5 blur-3xl"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-semibold mb-6">Send Me A Message</h3>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <input
                  name="user_name"
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 outline-none focus:border-red-500 transition"
                />

                <input
                  name="user_email"
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 outline-none focus:border-red-500 transition"
                />

                <input
                  name="subject"
                  type="text"
                  placeholder="Subject"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 outline-none focus:border-red-500 transition"
                />

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Your Message"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-4 outline-none focus:border-red-500 transition resize-none"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-red-600 hover:bg-red-500 transition px-8 py-4 rounded-xl font-medium disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>

                {success && (
                  <p
                    className={`mt-3 ${
                      success.includes('success')
                        ? 'text-green-500'
                        : 'text-red-500'
                    }`}
                  >
                    {success}
                  </p>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <div className="relative rounded-2xl border border-red-500/20 bg-zinc-900/50 p-8 overflow-hidden flex-1">
              <div className="absolute inset-0 bg-red-500/5 blur-3xl"></div>

              <div className="relative z-10 flex items-start gap-5">
                <FaEnvelope className="text-red-500 text-2xl mt-1" />

                <div>
                  <h4 className="font-semibold text-xl mb-2">Email</h4>
                  <p className="text-zinc-400">khkmehedi.desk@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl border border-red-500/20 bg-zinc-900/50 p-8 overflow-hidden">
              <div className="absolute inset-0 bg-red-500/5 blur-3xl"></div>

              <div className="relative z-10 flex items-start gap-5">
                <FaPhoneAlt className="text-red-500 text-2xl mt-1" />

                <div>
                  <h4 className="font-semibold text-xl mb-2">Phone</h4>
                  <p className="text-zinc-400">+880 1793550276</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl border border-red-500/20 bg-zinc-900/50 p-8 overflow-hidden">
              <div className="absolute inset-0 bg-red-500/5 blur-3xl"></div>

              <div className="relative z-10 flex items-start gap-5">
                <FaMapMarkerAlt className="text-red-500 text-2xl mt-1" />

                <div>
                  <h4 className="font-semibold text-xl mb-2">Location</h4>
                  <p className="text-zinc-400">Bangladesh</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-red-500/20 bg-gradient-to-r from-red-600/20 to-transparent p-8">
              <h3 className="text-2xl font-bold mb-3">
                Available For Freelance
              </h3>

              <p className="text-zinc-400">
                Open to freelance projects, collaborations and remote
                opportunities.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

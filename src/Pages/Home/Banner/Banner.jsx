import React from "react";
import { motion } from "framer-motion";

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-base-100">
      {/* Soft Background Gradient Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-120px] left-[-100px] w-[300px] h-[300px] bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-100px] w-[300px] h-[300px] bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Manage Clubs & Events <br />
              <span className="text-primary">
                Seamlessly in One Platform
              </span>
            </h1>

            <p className="text-lg text-base-content/70 max-w-lg">
              ClubSphere helps members discover clubs, register for events,
              and managers organize everything with ease.
            </p>

            {/* Buttons */}
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary rounded-xl px-6"
              >
                Explore Clubs
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-outline rounded-xl px-6"
              >
                Upcoming Events
              </motion.a>
            </div>
          </motion.div>

          {/* Right Card Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -50, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              }}
              className="card bg-white/70 shadow-xl backdrop-blur-md rounded-2xl p-8"
            >
              <h3 className="text-xl font-semibold">
                🎉 Next Event: Tech Meetup
              </h3>
              <p className="text-base-content/70 mt-2">
                Join 120+ members this weekend for networking and workshops.
              </p>

              <div className="mt-6 flex justify-between items-center">
                <span className="badge badge-primary badge-outline">
                  Saturday, 6 PM
                </span>
                <button className="btn btn-sm btn-primary rounded-lg">
                  Register
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

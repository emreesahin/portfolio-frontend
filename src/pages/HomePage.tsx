import { useEffect, useState } from "react";
import { getProjects } from "../services/PortfolioService";
import type { Project } from "../types/project";
import Layout from "../layouts/Layout";
import { motion } from "framer-motion";
import { useContent } from "../context/ContentContext";

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const t = useContent; // kısaltma

  useEffect(() => {
    getProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  return (
    <Layout>
      <div className="bg-gradient-to-b from-gray-900 to-black min-h-screen text-white">
        {/* HERO */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
          <motion.h1
            className="text-5xl sm:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {t("home_title")}
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-gray-300 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {t("home_subtitle")}
          </motion.p>
        </section>

        {/* PROJECTS */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">
              {t("projects_title")}
            </h2>

            {loading ? (
              <p className="text-center text-gray-400">Loading projects...</p>
            ) : projects.length ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((proj) => (
                  <motion.div
                    key={proj.id}
                    className="bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
                    whileHover={{ scale: 1.05 }}
                  >
                    <h3 className="text-xl font-semibold">{proj.title}</h3>
                    <p className="text-gray-300 mt-2">
                      {proj.summary || "Details coming soon..."}
                    </p>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-400">{t("projects_empty")}</p>
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section className="pt-16 pb-16 border-t border-gray-800">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-bold mb-6">{t("contact_title")}</h2>
            <p className="mb-8 text-gray-300">{t("contact_text")}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Form submission will be enabled later!");
              }}
              className="space-y-4 max-w-md mx-auto"
            >
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
              >
                {t("contact_button")}
              </button>
            </form>
          </div>
        </section>
      </div>
    </Layout>
  );
}

import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import ScrollReveal from "scrollreveal";

const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      title: t("about.features.realTimeReservations.title"),
      desc: t("about.features.realTimeReservations.desc"),
    },
    {
      title: t("about.features.smartManagement.title"),
      desc: t("about.features.smartManagement.desc"),
    },
    {
      title: t("about.features.multipleLocations.title"),
      desc: t("about.features.multipleLocations.desc"),
    },
    {
      title: t("about.features.fastModernUI.title"),
      desc: t("about.features.fastModernUI.desc"),
    },
    {
      title: t("about.features.secureSystem.title"),
      desc: t("about.features.secureSystem.desc"),
    },
    {
      title: t("about.features.optimizedPerformance.title"),
      desc: t("about.features.optimizedPerformance.desc"),
    },
  ];

  const stats = [
    { value: t("about.stats.reservations.value"), label: t("about.stats.reservations.label") },
    { value: t("about.stats.activeUsers.value"), label: t("about.stats.activeUsers.label") },
    { value: t("about.stats.parkingZones.value"), label: t("about.stats.parkingZones.label") },
    { value: t("about.stats.satisfactionRate.value"), label: t("about.stats.satisfactionRate.label") },
  ];

  useEffect(() => {
      document.body.style.overflow = "auto"
      window.scrollTo({ top: 0, behavior: "smooth" })
  
      const sr = ScrollReveal({
        reset: false,
        distance: '200px',
        origin: 'top',
        duration: 500,
        easing: 'ease-in-out',
        viewFactor: 0.4
      })
  
      sr.reveal('.sec1', { delay: 100 })
      sr.reveal('.sec2', { delay: 100 })
      sr.reveal('.sec3', { delay: 100 })
      sr.reveal('.sec4', { delay: 500, origin: 'bottom' })
      sr.reveal('.sec5', { delay: 500, origin: 'left' })
      sr.reveal('.sec6', { delay: 500, origin: 'right' })

    }, [])

  return (
    <div className="bg-gray-900 text-white min-h-screen px-6 py-12 mt-10">

      <section className="sec1 text-center max-w-4xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{t("about.hero.title")}</h1>
        <p className="text-gray-400 text-lg">{t("about.hero.desc")}</p>
      </section>

      <section className="sec2 max-w-5xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold mb-4">🚧 {t("about.problem.title")}</h2>
        <p className="text-gray-400 leading-7">{t("about.problem.desc")}</p>
      </section>

      <section className="sec3 max-w-5xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold mb-4">💡 {t("about.solution.title")}</h2>
        <p className="text-gray-400 leading-7">{t("about.solution.desc")}</p>
      </section>

      <section className="sec4 max-w-6xl mx-auto mb-20">
        <h2 className="text-2xl font-semibold mb-8 text-center">⚡ {t("about.features.title")}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec5 max-w-5xl mx-auto mb-20 text-center">
        <h2 className="text-2xl font-semibold mb-8">📊 {t("about.stats.title")}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-xl shadow-md">
              <p className="text-2xl font-bold text-indigo-400">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec6 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">{t("about.cta.title")}</h2>
        <p className="text-gray-400 mb-6">{t("about.cta.desc")}</p>
        <Link to='/create-reservation' className="cursor-pointer bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-xl font-semibold transition">
          {t("about.cta.button")}
        </Link>
      </section>
    </div>
  );
};

export default About;
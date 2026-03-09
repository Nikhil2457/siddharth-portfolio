function Education() {
  const education = [
    {
      degree: "B.Tech Artificial Intelligence & Data Science",
      institution: "B V Raju Institute of Technology",
      score: "CGPA: 8.53",
      year: "2022 – 2026"
    },
    {
      degree: "Intermediate (PCM)",
      institution: "Narayana Junior College",
      score: "98.00%",
      year: "2020 – 2022"
    },
    {
      degree: "SSC",
      institution: "Narayana E Techno School",
      score: "CGPA: 10.0",
      year: "2019 – 2020"
    },
  ];

  return (
    <section id="education" className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto bg-slate-50/50 dark:bg-slate-950/20">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-10 sm:mb-14 text-primary text-center">
        Education
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {education.map((item, i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-2">
              {item.degree}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-1">{item.institution}</p>
            <p className="text-primary font-medium">{item.score}</p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">{item.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
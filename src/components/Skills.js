function Skills() {
  const skills = [
    "Python",
    "SQL",
    "Snowflake",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Tableau",
    "PowerBI",
    
  ];

  return (
    <section id="skills" className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-10 sm:mb-14 text-primary text-center">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="
              px-5 sm:px-7 py-2.5 sm:py-3
              rounded-full
              text-sm sm:text-base font-medium
              bg-slate-100 dark:bg-slate-800
              text-slate-800 dark:text-slate-200
              border border-slate-300 dark:border-slate-700
              hover:bg-primary
              hover:text-slate-900              /* ← changed: stays dark on hover */
              hover:border-primary
              transition-all duration-300 ease-in-out
              shadow-sm hover:shadow-md
              cursor-default
            "
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
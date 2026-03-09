function About() {
  return (
    <section id="about" className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12 text-primary text-center">
        About Me
      </h2>

      <div className="max-w-4xl mx-auto text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-slate-300">
        <p className="mb-6">
          Undergraduate student pursuing B.Tech in Artificial Intelligence and Data Science at 
          <span className="font-semibold text-primary"> B V Raju Institute of Technology</span>.
        </p>
        <p className="mb-6">
          Passionate about <strong>Machine Learning</strong>, <strong>Data Analysis</strong>, 
          and <strong>Deep Learning</strong>. Hands-on experience with Python, SQL, TensorFlow, 
          Scikit-learn, and deploying models on Azure.
        </p>
        <p>
          Constantly learning and building projects to solve real-world problems using data and AI.
        </p>
      </div>
    </section>
  );
}

export default About;
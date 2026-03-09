import { TypeAnimation } from 'react-type-animation';

function Hero() {
  return (
    <section className="min-h-[85vh] sm:min-h-screen flex flex-col justify-center items-center text-center px-5 sm:px-8 pt-24 pb-16">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary tracking-tight mb-5 sm:mb-8">
        Padala Siddharth
      </h1>

      <div className="text-lg sm:text-xl md:text-2xl text-slate-700 dark:text-slate-300 max-w-3xl mb-6 sm:mb-10 min-h-[5rem] px-2">
        <TypeAnimation
          sequence={[
            'Artificial Intelligence & Data Science Student',
            2200,
            'Passionate about Machine Learning, Data Analysis & Deep Learning',
            2200,
            'Python • Snowflake • Tableau • SQL',
            2200,
            
          ]}
          wrapper="span"
          speed={50}
          deletionSpeed={40}
          repeat={Infinity}
          cursor={true}
        />
      </div>

      <div className="text-base sm:text-lg text-slate-600 dark:text-slate-400 space-y-2 mb-8 sm:mb-12">
        <p>B V Raju Institute of Technology</p>
        <p>padalasiddarth@gmail.com</p>
        <p>+91 85208 17822</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <a
          href="#projects"
          className="bg-primary text-slate-900 px-7 sm:px-9 py-3.5 rounded-lg font-semibold hover:bg-cyan-300 transition shadow-md text-base sm:text-lg"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border-2 border-primary text-primary px-7 sm:px-9 py-3.5 rounded-lg font-semibold hover:bg-primary/10 transition text-base sm:text-lg"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}

export default Hero;
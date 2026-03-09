function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12 text-primary">
        Get in Touch
      </h2>

      <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6 text-lg sm:text-xl text-slate-700 dark:text-slate-300">
        <p className="font-medium">padalasiddarth@gmail.com</p>
        <p>+91 85208 17822</p>
        <p>B V Raju Institute of Technology, Narsapur, Telangana</p>
      </div>

      <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row gap-5 justify-center">
        <a
          href="mailto:padalasiddarth@gmail.com"
          className="bg-primary text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-300 transition shadow-md"
        >
          Email Me
        </a>
        <a
          href="tel:+918520817822"
          className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/10 transition"
        >
          Call Me
        </a>
      </div>
    </section>
  );
}

export default Contact;
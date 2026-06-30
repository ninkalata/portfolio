import { motion } from "framer-motion";
function Hero() {
  
  return (
    <section id="hero" className="min-h-[90vh] bg-slate-900 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <motion.div
  initial={{ opacity: 0, x: -100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
>
          <h1 className="text-6xl font-bold">
            About me <span className="text-blue-400"></span> 👋
          </h1>

          <p className="mt-6 text-2xl">
            Technical Lead | .NET Developer | GenAI Engineer
          </p>

          <p className="mt-6 text-gray-300 leading-8">
            I build AI-powered applications using .NET, AWS, Azure,
            Semantic Kernel, LangChain, Amazon Bedrock and Large
            Language Models.
          </p>
</motion.div>
          <div className="mt-10 flex gap-5">
            <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
              <a
  href="/NinkaLataResume.pdf"
  download
  className="bg-blue-600 px-6 py-3 rounded-lg"
>
  Download Resume
</a>
              
            </button>

            <button className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-500">
              View Projects
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-full bg-blue-500/20 border-4 border-blue-500 flex items-center justify-center">
            <span className="text-8xl">👩‍💻</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
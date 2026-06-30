function About() {
  return (
    <section id="about" className="bg-slate-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-blue-400">
          About Me
        </h2>

        <p className="mt-8 text-xl text-gray-300 leading-9 max-w-4xl">
          I'm a Technical Lead with 7+ years of experience in designing
          scalable enterprise applications using .NET, C#, SQL Server,
          AWS and Azure.

          I specialize in Generative AI, Agentic AI, Semantic Kernel,
          LangChain, Amazon Bedrock, Azure OpenAI and RAG-based
          applications.

          I enjoy building AI solutions that solve real-world business
          problems and mentoring engineering teams.
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-12">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">7+</h3>
            <p className="text-gray-300 mt-2">Years Experience</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">20+</h3>
            <p className="text-gray-300 mt-2">Projects Delivered</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">15+</h3>
            <p className="text-gray-300 mt-2">AI Technologies</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">100%</h3>
            <p className="text-gray-300 mt-2">Learning Mindset</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
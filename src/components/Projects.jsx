function Projects() {
  const projects = [
    {
      title: "AI Resume Analyzer",
      tech: ".NET • React • Azure OpenAI",
      desc: "Analyze resumes, calculate ATS score and provide AI-powered improvement suggestions."
    },
    {
      title: "RAG Chatbot",
      tech: "Python • LangChain • FAISS",
      desc: "Upload PDFs and ask questions using Retrieval-Augmented Generation."
    },
    {
      title: "Local LLM Chatbot",
      tech: ".NET • Ollama • Semantic Kernel",
      desc: "Offline AI chatbot powered by local LLMs using Ollama."
    },
    {
      title: "Multi-Agent AI System",
      tech: "LangGraph • MCP • Bedrock",
      desc: "Planner, Researcher and Reviewer agents working together."
    }
  ];

  return (
    <section id="projects" className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-blue-400 mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-8 hover:scale-105 transition duration-300 shadow-lg"
            >
              <h3 className="text-3xl font-bold text-white">
                {project.title}
              </h3>

              <p className="text-blue-400 mt-3">
                {project.tech}
              </p>

              <p className="text-gray-300 mt-5 leading-7">
                {project.desc}
              </p>

              <div className="mt-8 flex gap-4">
                <button className="bg-blue-600 px-5 py-2 rounded-lg">
                  GitHub
                </button>

                <button className="border border-blue-500 px-5 py-2 rounded-lg">
                  Live Demo
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
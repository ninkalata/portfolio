import { motion } from "framer-motion";
function Skills() {
  const skillCategories = [
    {
      title: "💻 Backend",
      skills: [".NET", "ASP.NET Core", "C#", "Web API", "Entity Framework"]
    },
    {
      title: "🤖 AI / GenAI",
      skills: [
        "Semantic Kernel",
        "LangChain",
        "Amazon Bedrock",
        "Azure OpenAI",
        "RAG",
        "MCP"
      ]
    },
    {
      title: "☁️ Cloud",
      skills: [
        "AWS",
        "Azure",
        "Docker",
        "GitHub",
        "Azure DevOps"
      ]
    },
    {
      title: "🛠 Database & Tools",
      skills: [
        "SQL Server",
        "Postman",
        "Git",
        "Visual Studio",
        "VS Code"
      ]
    }
  ];

  return (
    <section id="skills" className="bg-slate-900 text-white py-20">
    
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-blue-400 mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
          <motion.div
  key={index}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.5 }}
  className="bg-slate-800 rounded-xl p-6 shadow-lg"
>
              <h3 className="text-2xl font-semibold text-blue-300 mb-4">
                {category.title}
              </h3>

              <ul className="space-y-3 text-gray-300">
                {category.skills.map((skill, i) => (
                  <li key={i}>✔ {skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
   
    </section>
  );
}

export default Skills;
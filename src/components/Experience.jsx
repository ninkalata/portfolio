function Experience() {
  const experiences = [
    {
      role: "Technical Lead",
      company: "TCS",
      duration: "2024 - Present",
      description:
        "Leading development of AI-powered enterprise applications using .NET, AWS, Azure and Generative AI technologies."
    },
    {
      role: "Senior Software Engineer",
      company: "TCS",
      duration: "2022 - 2024",
      description:
        "Developed scalable REST APIs, microservices and cloud-based applications using ASP.NET Core and SQL Server."
    },
    {
      role: "Software Engineer",
      company: "TCS",
      duration: "2018 - 2022",
      description:
        "Built enterprise applications using C#, .NET Framework, ASP.NET MVC and SQL Server."
    }
  ];

  return (
    <section id="experience" className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl font-bold text-blue-400 mb-12">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800 p-8 rounded-xl shadow-lg"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-bold">{exp.role}</h3>
                  <p className="text-blue-400 text-xl">{exp.company}</p>
                </div>

                <span className="text-gray-400">{exp.duration}</span>
              </div>

              <p className="mt-5 text-gray-300 leading-7">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
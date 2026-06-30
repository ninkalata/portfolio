function Certifications() {
  const certifications = [
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services"
    },
    {
      title: "GitHub Copilot",
      issuer: "GitHub"
    },
    {
      title: "Azure AI Fundamentals",
      issuer: "Microsoft"
    },
    {
      title: "Generative AI",
      issuer: "TCS / Internal Learning"
    }
  ];

  return (
    <section id="certifications" className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl font-bold text-blue-400 mb-12">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-6 text-center hover:scale-105 transition"
            >
              <div className="text-5xl mb-4">🏆</div>

              <h3 className="text-xl font-bold">
                {cert.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
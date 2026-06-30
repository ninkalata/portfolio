import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-blue-400 mb-10">
          Contact Me
        </h2>

        <p className="text-xl text-gray-300 mb-10">
          I'm open to .NET, GenAI and AI Engineering opportunities.
          Feel free to connect with me.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <a
            href="https://github.com/ninkalata"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-6 rounded-xl text-center hover:bg-slate-700 transition"
          >
            <FaGithub className="text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-bold">GitHub</h3>
            <p className="text-gray-400 mt-2">@ninkalata</p>
          </a>

          <a
            href="https://linkedin.com/in/YOUR-LINKEDIN"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-6 rounded-xl text-center hover:bg-slate-700 transition"
          >
            <FaLinkedin className="text-5xl mx-auto mb-4 text-blue-500" />
            <h3 className="text-xl font-bold">LinkedIn</h3>
            <p className="text-gray-400 mt-2">Let's Connect</p>
          </a>

          <a
            href="mailto:yourmail@gmail.com"
            className="bg-slate-800 p-6 rounded-xl text-center hover:bg-slate-700 transition"
          >
            <FaEnvelope className="text-5xl mx-auto mb-4 text-red-400" />
            <h3 className="text-xl font-bold">Email</h3>
            <p className="text-gray-400 mt-2">yourmail@gmail.com</p>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
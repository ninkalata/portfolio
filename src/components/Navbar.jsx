function Navbar() {
  return (
    // <nav className="bg-slate-900 text-white flex justify-between items-center px-8 py-5">
    <nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md z-50 text-white flex justify-between items-center px-8 py-5">
      <h1 className="text-3xl font-bold text-blue-400">
        Ninka Lata
      </h1>

     <ul className="flex gap-8 text-lg">
  <li>
    <a href="#hero" className="hover:text-blue-400">
      Home
    </a>
  </li>

  <li>
    <a href="#about" className="hover:text-blue-400">
      About
    </a>
  </li>

  <li>
    <a href="#skills" className="hover:text-blue-400">
      Skills
    </a>
  </li>

  <li>
    <a href="#projects" className="hover:text-blue-400">
      Projects
    </a>
  </li>

  <li>
    <a href="#experience" className="hover:text-blue-400">
      Experience
    </a>
  </li>

  <li>
    <a href="#certifications" className="hover:text-blue-400">
      Certifications
    </a>
  </li>

  <li>
    <a href="#contact" className="hover:text-blue-400">
      Contact
    </a>
  </li>
</ul>
    </nav>
  );
}

export default Navbar;
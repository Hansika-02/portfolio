function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950 flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold">
          Hansika.
        </h1>

        <div className="space-x-6">
          <a href="#about" className="hover:text-blue-400">
            About
          </a>

          <a href="#skills" className="hover:text-blue-400">
            Skills
          </a>

          <a href="#projects" className="hover:text-blue-400">
            Projects
          </a>

          <a href="#contact" className="hover:text-blue-400">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center h-[80vh]">

        <p className="text-blue-400 text-lg mb-4">
          Hello, I'm
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Hansika Kansal
        </h1>

        <h2 className="text-2xl text-gray-300 mb-6">
          AI & ML Student | Future Full-Stack Developer
        </h2>

        <p className="max-w-2xl text-gray-400 mb-8">
          Passionate about Web Development, Artificial Intelligence,
          and Problem Solving. Currently building projects and
          preparing for internships and placements.
        </p>

        <div className="flex gap-4">
          <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
            <a
            href="/resume.pdf"
            download
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Download Resume
            </a>
          </button>

          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black">
            Contact Me
          </button>
        </div>

      </section>

      {/* About Section */}
      <section
      id="about"
      className="max-w-5xl mx-auto px-6 py-24"
      >
        <h2 className="text-4xl font-bold mb-8 text-center">
        About Me
        </h2>

        <div className="bg-slate-900 p-8 rounded-xl">
        <p className="text-lg text-gray-300 leading-8">
        I am a third-year Computer Science Engineering student
        specializing in Artificial Intelligence and Machine Learning.
        I enjoy building web applications, exploring AI technologies,
        and solving programming problems.

        <br /><br />

        Currently, I am focusing on Full-Stack Development, Data
        Structures & Algorithms, and preparing for internships
        and placements. My goal is to become a skilled software
        engineer capable of building impactful products.
        </p>
        </div>
      </section>

      {/* Skills Section */}
  <section
    id="skills"
    className="max-w-6xl mx-auto px-6 py-24"
  >
    <h2 className="text-4xl font-bold text-center mb-12">
      Skills
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        Java
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        Python
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        HTML
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        CSS
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        JavaScript
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        React
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        Node.js
      </div>

      <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
        MongoDB
      </div>

    </div>
  </section>
    

    {/* Projects Section */}
    <section id="projects"
    className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
      Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

      {/* Project 1 */}
       <div className="bg-slate-900 rounded-xl p-6 hover:scale-105 hover:shadow-xl transition duration-300">
        <h3 className="text-2xl font-semibold mb-4">
        AI Real Estate Marketplace
        </h3>

          <p className="text-gray-400 mb-6">
          Property listing platform with AI-powered recommendations,
          user authentication, and responsive design.
          </p>

          <div className="flex gap-3">
          <button className="bg-blue-600 px-4 py-2 rounded-lg">
            GitHub
          </button>

          <button className="border px-4 py-2 rounded-lg">
            Live Demo
          </button>
       </div>
      </div>

    {/* Project 2 */}
    <div className="bg-slate-900 rounded-xl p-6 hover:scale-105 hover:shadow-xl transition duration-300">
      <h3 className="text-2xl font-semibold mb-4">
        Task Manager
      </h3>

      <p className="text-gray-400 mb-6">
        Full-stack task management application with CRUD operations,
        authentication, and MongoDB database integration.
      </p>

      <div className="flex gap-3">
        <button className="bg-blue-600 px-4 py-2 rounded-lg">
          GitHub
        </button>

        <button className="border px-4 py-2 rounded-lg">
          Live Demo
        </button>
      </div>
    </div>

    {/* Project 3 */}
    <div className="bg-slate-900 rounded-xl p-6 hover:scale-105 hover:shadow-xl transition duration-300">
      <h3 className="text-2xl font-semibold mb-4">
        Weather App
      </h3>

      <p className="text-gray-400 mb-6">
        Weather forecasting application using external APIs with
        responsive UI and real-time updates.
      </p>

      <div className="flex gap-3">
        <button className="bg-blue-600 px-4 py-2 rounded-lg">
          GitHub
        </button>

        <button className="border px-4 py-2 rounded-lg">
          Live Demo
        </button>
      </div>
    </div>

   </div>
  </section>

  {/* Contact Section */}
  <section
    id="contact"
    className="max-w-4xl mx-auto px-6 py-24 text-center"
  >
    <h2 className="text-4xl font-bold mb-8">
      Contact Me
    </h2>

    <p className="text-gray-400 mb-8">
      I'm currently looking for internships and opportunities.
      Feel free to reach out.
    </p>

    <div className="space-y-3">

      <p>
        Email:
        <a
          href="khansika801@gmail.com"
          className="text-blue-400 hover:text-blue-300 ml-2"
        >
          khansika801@gmail.com
        </a>
      </p>

      <p>
        LinkedIn:
        <a
        href="www.linkedin.com/in/hansika-kansal-aa7947290"
        target="_blank"
        rel="noreferrer"
        className="text-blue-400 hover:text-blue-300 ml-2"
        >
          View Profile
        </a>
      </p>

      <p>
        GitHub:
        <a
          href="https://github.com/Hansika-02"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:text-blue-300 ml-2"
        >
          View GitHub
        </a>
      </p>

    </div>
  </section>
    
    <footer className="border-t border-slate-800 py-6 text-center text-gray-400">
        © 2026 Hansika Kansal. Built with React & Tailwind CSS.
    </footer>
    
    </div>
  );
}

export default App;
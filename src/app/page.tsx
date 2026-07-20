"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaLinkedin, FaGithub, FaSlack, FaTwitter } from "react-icons/fa";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [animateSkills, setAnimateSkills] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "work", "contact"];
      const scrollPosition = window.scrollY + 300;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
          }
        }
      }

      // Animate skills when scroll into view
      const skillsSection = document.getElementById("skills");
      if (skillsSection) {
        const skillsSectionTop = skillsSection.offsetTop - 400;
        if (window.scrollY >= skillsSectionTop && !animateSkills) {
          setAnimateSkills(true);
        }
      }
    };

    // Intersection Observer for scroll reveal
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("scroll-hidden");
          entry.target.classList.add("scroll-visible");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".scroll-hidden").forEach((el) => {
      observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [animateSkills]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-teal-50">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg z-50 px-5 md:px-8 py-4 border-b border-teal-100">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <button
            onClick={() => scrollToSection("home")}
            className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-800 animate-float cursor-pointer"
          >
            Sylvester
          </button>
          <div className="flex items-center gap-5 md:gap-7">
            {["home", "about", "skills", "work", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`text-base font-semibold transition-all duration-300 relative cursor-pointer ${
                  activeSection === section
                    ? "text-teal-600"
                    : "text-gray-700 hover:text-teal-600"
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
                {activeSection === section && (
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-teal-600 rounded-full animate-fade-in-up"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24">
        {/* Home Section */}
        <section
          id="home"
          className="min-h-[85vh] flex items-center px-5 md:px-8 py-16"
        >
          <div className="max-w-5xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 scroll-hidden stagger-1">
              <div className="mb-7">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-7 py-3.5 rounded-xl font-semibold shadow-xl shadow-teal-600/25 hover:shadow-teal-600/35 transition-all duration-300 transform hover:-translate-y-0.5 btn-shine cursor-pointer"
                >
                  Let&apos;s Work Together
                </button>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 animate-fade-in-up stagger-2">
                  Hi,
                </h1>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 animate-fade-in-up stagger-3">
                  I&apos;m{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-800">
                    Sylvester
                  </span>
                </h1>
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 animate-fade-in-up stagger-4">
                  Full Stack Web Developer
                </h2>
                <div className="flex gap-4 animate-fade-in-up stagger-4">
                  <a
                    href="https://www.linkedin.com/in/sylvester-asuquo-115014343?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-800 transition-colors duration-300 cursor-pointer"
                  >
                    <FaLinkedin className="w-8 h-8" />
                  </a>
                  <a
                    href="https://github.com/sylvesteremma"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-800 transition-colors duration-300 cursor-pointer"
                  >
                    <FaGithub className="w-8 h-8" />
                  </a>
                  <a
                    href="https://syl-vi.slack.com/team/U0BFJ7PC71B"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-800 transition-colors duration-300 cursor-pointer"
                  >
                    <FaSlack className="w-8 h-8" />
                  </a>
                  <a
                    href="https://x.com/Stewie_bre?t=QSbG6MY5vTD9u1Ka8g6kCg&s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-800 transition-colors duration-300 cursor-pointer"
                  >
                    <FaTwitter className="w-8 h-8" />
                  </a>
                </div>
              </div>
            </div>

            {/* Passport Image with Blob Background */}
            <div className="flex-1 flex justify-center lg:justify-end scroll-hidden stagger-3">
              <div className="relative">
                {/* Decorative blobs */}
                <div
                  className="absolute -top-4 -right-4 w-20 h-20 bg-teal-200 rounded-full opacity-50 animate-float"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div
                  className="absolute -bottom-7 -left-7 w-24 h-24 bg-teal-300 rounded-full opacity-40 animate-float"
                  style={{ animationDelay: "1s" }}
                ></div>
                <div
                  className="absolute -top-10 -left-10 w-14 h-14 bg-teal-400 rounded-full opacity-30 animate-float"
                  style={{ animationDelay: "1.5s" }}
                ></div>

                <div className="w-56 h-56 md:w-64 md:h-64 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-2xl shadow-teal-500/25 animate-pulse-glow">
                  <div className="w-48 h-48 md:w-56 md:h-56 bg-white rounded-full p-2 shadow-inner">
                    <Image
                      src="/profile.png"
                      alt="Sylvester"
                      width={280}
                      height={280}
                      className="rounded-full object-cover w-full h-full border-2 border-teal-200 shadow-lg"
                      priority
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="min-h-[85vh] flex items-center px-5 md:px-8 py-20 bg-gradient-to-br from-teal-50 to-white"
        >
          <div className="max-w-5xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-14">
            {/* Image */}
            <div className="flex-1 flex justify-center lg:justify-start scroll-hidden stagger-1">
              <div className="relative">
                <div className="absolute -top-5 -left-5 w-full h-full border-2 border-teal-200 rounded-xl transform rotate-2"></div>
                <div className="absolute -bottom-5 -right-5 w-full h-full border-2 border-teal-400 rounded-xl transform -rotate-2"></div>
                <div className="relative">
                  <Image
                    src="/profile.png"
                    alt="Sylvester"
                    width={320}
                    height={400}
                    className="rounded-xl object-cover w-60 h-72 md:w-72 md:h-96 shadow-2xl hover:shadow-teal-600/25 transition-all duration-500 transform hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* About Text */}
            <div className="flex-1 scroll-hidden stagger-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                About
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-teal-600 to-teal-400 rounded-full mb-5"></div>
              <h3 className="text-2xl md:text-3xl font-semibold text-teal-700 mb-7">
                I&apos;m Sylvester
              </h3>
              <div className="space-y-4">
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                  I got into web design because I enjoy combining technology
                  with creativity. Over the years, I&apos;ve worked on many
                  projects, learning and improving my skills along the way. I
                  stay up-to-date with the latest trends to ensure my designs
                  are fresh and effective.
                </p>
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed p-5 bg-gradient-to-br from-teal-50 to-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-3 border-teal-500">
                  I build full stack web applications using modern technologies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="min-h-[85vh] flex items-center px-5 md:px-8 py-20"
        >
          <div className="max-w-5xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-14">
            <div className="flex-1 scroll-hidden stagger-1">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Skills
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-teal-600 to-teal-400 rounded-full mb-5"></div>
              <h3 className="text-2xl md:text-3xl font-semibold text-teal-700 mb-7">
                Professional Skills
              </h3>
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-10 p-5 bg-gradient-to-br from-white to-teal-50 rounded-xl shadow-md">
                Crafting Exceptional Digital Experiences. Mastery of
                industry-leading design software to create stunning and
                effective visual content.
              </p>

              {/* Skills List */}
              <div className="space-y-6">
                {[
                  {
                    name: "HTML",
                    percentage: 95,
                    color: "from-orange-500 to-orange-600",
                  },
                  {
                    name: "CSS3",
                    percentage: 85,
                    color: "from-blue-500 to-blue-600",
                  },
                  {
                    name: "JavaScript",
                    percentage: 90,
                    color: "from-yellow-500 to-yellow-600",
                  },
                  {
                    name: "Tailwind",
                    percentage: 88,
                    color: "from-cyan-500 to-cyan-600",
                  },
                  {
                    name: "React",
                    percentage: 85,
                    color: "from-cyan-400 to-blue-500",
                  },
                  {
                    name: "Next",
                    percentage: 80,
                    color: "from-gray-800 to-gray-900",
                  },
                  {
                    name: "Node",
                    percentage: 75,
                    color: "from-green-600 to-green-700",
                  },
                  {
                    name: "Nest",
                    percentage: 70,
                    color: "from-red-600 to-red-700",
                  },
                ].map((skill, index) => (
                  <div
                    key={index}
                    className="space-y-3 scroll-hidden stagger-1"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-lg text-gray-800">
                        {skill.name}
                      </span>
                      <span className="font-semibold text-lg text-teal-700">
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                      <div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full skill-bar`}
                        style={{
                          width: animateSkills ? `${skill.percentage}%` : "0%",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Image */}
            <div className="flex-1 flex justify-center lg:justify-end scroll-hidden stagger-2">
              <div className="relative">
                <div className="absolute -top-7 -right-7 w-full h-full bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl transform rotate-4"></div>
                <div className="relative">
                  <div className="w-52 h-52 md:w-64 md:h-64 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center shadow-2xl">
                    <div className="relative">
                      <Image
                        src="/profile.png"
                        alt="Skills"
                        width={240}
                        height={240}
                        className="rounded-xl object-cover w-44 h-44 md:w-52 md:h-52 shadow-xl hover:scale-105 transition-transform duration-500 border-2 border-white"
                      />
                      <div className="absolute -top-4 -right-4 bg-teal-600 text-white px-4 py-1.5 rounded-full shadow-lg font-semibold text-sm">
                        Expert
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section
          id="work"
          className="min-h-[85vh] flex items-center px-5 md:px-8 py-20 bg-gradient-to-br from-teal-50 to-white"
        >
          <div className="max-w-5xl mx-auto w-full">
            <div className="text-center mb-16 scroll-hidden stagger-1">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Work
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-teal-600 to-teal-400 rounded-full mx-auto"></div>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Web Design",
                  icon: "🌐",
                  color: "from-teal-500 to-emerald-500",
                  description:
                    "Responsive business and portfolio websites built with Next.js + Tailwind CSS. Mobile-first and fast.",
                },
                {
                  title: "UI/UX Design",
                  icon: "🎨",
                  color: "from-blue-500 to-cyan-500",
                  description:
                    "Figma to Code. I turn designs into pixel-perfect, accessible websites with smooth animations.",
                },
                {
                  title: "Full-Stack Apps",
                  icon: "⚙️",
                  color: "from-purple-500 to-pink-500",
                  description:
                    "Next.js + Node.js + Database. User auth, dashboards, CRUD operations, and API integrations.",
                },
                {
                  title: "API Development",
                  icon: "🔌",
                  color: "from-indigo-500 to-purple-500",
                  description:
                    "REST APIs with Express and Node.js. Student management system, auth, and data handling.",
                },
                {
                  title: "Contact/Email Systems",
                  icon: "✉️",
                  color: "from-yellow-500 to-orange-500",
                  description:
                    "Feedback forms that send emails instantly. Built with Next.js API Routes + SendGrid.",
                },
                {
                  title: "E-commerce / Landing Pages",
                  icon: "🛒",
                  color: "from-rose-500 to-red-500",
                  description:
                    "Product pages, carts, and payment-ready landing pages. Optimized for conversions.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group bg-white p-7 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer scroll-hidden stagger-1"
                >
                  <div
                    className={`w-full h-40 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-5 overflow-hidden`}
                  >
                    <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="min-h-[85vh] flex items-center px-5 md:px-8 py-20"
        >
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-12 scroll-hidden stagger-1">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Contact
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-teal-600 to-teal-400 rounded-full mx-auto"></div>
            </div>

            <div className="bg-gradient-to-br from-white to-teal-50 p-7 md:p-10 rounded-2xl shadow-2xl scroll-hidden stagger-2">
              <form onSubmit={handleSubmit} className="space-y-7">
                {status === "success" && (
                  <div className="bg-green-100 text-green-800 p-5 rounded-xl text-center font-medium text-lg animate-fade-in-up">
                    Thank you for your message! I&apos;ll get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="bg-red-100 text-red-800 p-5 rounded-xl text-center font-medium text-lg animate-fade-in-up">
                    Oops! Something went wrong. Please try again later.
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium text-base mb-3">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none transition-all duration-300 shadow-md hover:shadow-lg text-lg"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium text-base mb-3">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none transition-all duration-300 shadow-md hover:shadow-lg text-lg"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium text-base mb-3">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none transition-all duration-300 shadow-md hover:shadow-lg resize-none text-lg"
                    placeholder="Your Message"
                    required
                  />
                </div>
                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-10 py-4 rounded-lg font-semibold text-lg shadow-xl shadow-teal-600/25 hover:shadow-teal-600/35 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none btn-shine cursor-pointer"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-teal-800 to-teal-900 text-white py-10 px-5 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-2xl font-semibold mb-2">Sylvester</p>
            <p className="text-teal-300 text-base">Full Stack Web Developer</p>
          </div>
          <div className="text-center md:text-right text-teal-200 space-y-2">
            <p className="text-base">Phone: +2348133670139</p>
            <p className="text-base">
              Email: sylvesteremmaasuquo1998@gmail.com
            </p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-8 pt-8 border-t border-teal-700 text-center text-teal-300 text-sm">
          <p>&copy; 2026 Sylvester. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

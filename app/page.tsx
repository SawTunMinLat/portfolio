import ProjectGallery from "./components/ProjectGallery";
import ContactForm from "./components/ContactForm";
import {
  certifications,
  education,
  profile,
  projects,
  skills,
  stats,
  timeline,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              className="w-10 h-10 rounded-full object-cover object-top bg-white ring-1 ring-slate-200 shrink-0"
            />
            <div className="leading-tight min-w-0">
              <div className="font-bold text-sm sm:text-base text-[#0f2b66] truncate">
                {profile.name}
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {profile.tagline}
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#timeline" className="hover:text-[#0f2b66] transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-[#0f2b66] transition">
              Proof of Work
            </a>
            <a href="#skills" className="hover:text-[#0f2b66] transition">
              Skills
            </a>
            <a href="#contact" className="hover:text-[#0f2b66] transition">
              Contact
            </a>
          </nav>

          <a
            href="#projects"
            className="bg-[#f97316] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg transition shrink-0"
          >
            View Work
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Compact Intro / Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-12 sm:pb-14">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-5">
                <img
                  src={profile.photo}
                  alt={profile.photoAlt}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top bg-white border border-slate-200 shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold text-orange-600 uppercase tracking-wider mb-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                    {profile.tagline}
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f2b66]">
                    {profile.headline}
                  </h1>
                </div>
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {profile.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="bg-[#0f2b66] hover:bg-[#0b1f4d] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                >
                  Browse Proof of Work
                </a>
                <a
                  href="#timeline"
                  className="border border-slate-300 hover:border-[#0f2b66] text-[#0f2b66] text-sm font-medium px-5 py-2.5 rounded-lg transition"
                >
                  Career Timeline
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#0f2b66]">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof of Work / Project Gallery */}
        <section
          id="projects"
          className="py-14 sm:py-16 bg-white border-y border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-2">
                Proof of Work
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Real engineering projects organized by year. Click any project
                photo to enlarge.
              </p>
            </div>
            <ProjectGallery projects={projects} />
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="timeline" className="py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-2">
                26+ Years Experience Timeline
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Career progression spanning electrical installation, marine
                automation, robotic palletizing, packaging lines, greenhouse
                automation, and F&B vending systems.
              </p>
            </div>

            <div className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-300">
              {timeline.map((item) => (
                <div
                  key={`${item.period}-${item.organization}-${item.role}`}
                  className="relative pl-9"
                >
                  <span className="absolute left-[5px] top-1.5 w-3.5 h-3.5 rounded-full bg-orange-500 ring-4 ring-slate-50" />
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                      <h3 className="text-lg font-bold text-[#0f2b66]">
                        {item.role}
                      </h3>
                      <span className="text-xs font-semibold text-orange-600 uppercase tracking-wide shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-500 mb-3">
                      {item.organization} • {item.location}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      {item.summary}
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-12">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-lg font-bold text-[#0f2b66] mb-4">
                  Certifications & Training
                </h3>
                <ul className="space-y-4">
                  {certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="border-b border-slate-100 last:border-b-0 pb-3.5 last:pb-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-800">
                          {cert.title}
                        </p>
                        {cert.year && (
                          <span className="text-xs font-semibold text-orange-600 shrink-0">
                            {cert.year}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {cert.issuer}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-lg font-bold text-[#0f2b66] mb-4">
                  Education & Languages
                </h3>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.qualification}>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-800">
                          {edu.qualification}
                        </p>
                        <span className="text-xs font-semibold text-orange-600 shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {edu.details}
                      </p>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                      Languages
                    </p>
                    <p className="text-sm text-slate-700">
                      {profile.languages.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section
          id="skills"
          className="py-14 sm:py-16 bg-white border-y border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-8">
              Technical Expertise
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5"
                >
                  <h3 className="font-bold text-sm text-[#0f2b66] mb-3">
                    {group.category}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2b66] mb-3">
                Get in Touch
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Available for technical discussions, industrial automation
                consulting, commissioning support, and engineering
                collaborations.
              </p>
              <div className="space-y-2 text-sm text-slate-700">
                <p>
                  <strong className="text-slate-900">Name:</strong>{" "}
                  {profile.name}
                </p>
                <p>
                  <strong className="text-slate-900">Location:</strong>{" "}
                  {profile.location}
                </p>
                <p>
                  <strong className="text-slate-900">Email:</strong>{" "}
                  {profile.email}
                </p>
                {profile.linkedin && (
                  <p>
                    <strong className="text-slate-900">LinkedIn:</strong>{" "}
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0f2b66] hover:underline"
                    >
                      {profile.linkedinLabel || profile.linkedin}
                    </a>
                  </p>
                )}
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="bg-[#0b1f4d] text-slate-300 text-sm py-7">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-slate-400">Personal Engineering Portfolio</p>
        </div>
      </footer>
    </div>
  );
}

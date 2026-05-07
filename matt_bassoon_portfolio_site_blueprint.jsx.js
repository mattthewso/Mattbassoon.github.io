export default function MattBassoonSite() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-serif">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center bg-gradient-to-b from-stone-900 to-stone-700 text-white px-6">
        <div className="max-w-3xl text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Matt Bassoon
          </h1>
          <p className="text-xl md:text-2xl text-stone-200">
            Bassoonist • Performer • Teacher
          </p>
          <p className="text-base md:text-lg text-stone-300 leading-relaxed">
            Classical performance, chamber music, orchestral work, and private instruction.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="#listen"
              className="px-6 py-3 rounded-2xl bg-white text-stone-900 hover:scale-105 transition"
            >
              Listen
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-2xl border border-white hover:bg-white hover:text-stone-900 transition"
            >
              Contact
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="aspect-square rounded-3xl bg-stone-300 flex items-center justify-center text-stone-600 text-lg shadow-xl">
          Your Photo Here
        </div>

        <div className="space-y-6">
          <h2 className="text-4xl font-bold">About</h2>
          <p className="text-lg leading-relaxed text-stone-700">
            I am a bassoonist focused on orchestral, chamber, and solo performance. My work includes classical repertoire, collaborations with contemporary musicians, and private teaching.
          </p>
          <p className="text-lg leading-relaxed text-stone-700">
            This site includes recordings, upcoming performances, and teaching information.
          </p>
        </div>
      </section>

      {/* Media */}
      <section id="listen" className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <div>
            <h2 className="text-4xl font-bold">Recordings</h2>
            <p className="text-stone-600 mt-2">
              Add YouTube videos, SoundCloud tracks, or performance clips here.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="rounded-3xl bg-stone-100 p-6 shadow-lg space-y-4"
              >
                <div className="aspect-video rounded-2xl bg-stone-300 flex items-center justify-center text-stone-600">
                  Video Embed
                </div>
                <h3 className="text-2xl font-semibold">
                  Performance Title
                </h3>
                <p className="text-stone-600">
                  Short description of the piece, ensemble, or venue.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching */}
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
        <div className="space-y-5">
          <h2 className="text-4xl font-bold">Teaching</h2>
          <p className="text-lg text-stone-700 leading-relaxed">
            Private lessons available for middle school, high school, college audition prep, and adult learners.
          </p>
          <ul className="space-y-3 text-stone-700 list-disc list-inside">
            <li>Beginner through advanced instruction</li>
            <li>Reed guidance and fundamentals</li>
            <li>Audition preparation</li>
            <li>Online or in-person lessons</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-stone-200 p-8 shadow-xl">
          <h3 className="text-2xl font-semibold mb-4">Lesson Inquiry</h3>
          <div className="space-y-4">
            <input
              className="w-full p-3 rounded-xl border border-stone-300"
              placeholder="Name"
            />
            <input
              className="w-full p-3 rounded-xl border border-stone-300"
              placeholder="Email"
            />
            <textarea
              className="w-full p-3 rounded-xl border border-stone-300 min-h-[120px]"
              placeholder="Message"
            />
            <button className="px-6 py-3 rounded-2xl bg-stone-900 text-white hover:scale-105 transition">
              Send
            </button>
          </div>
        </div>
      </section>

      {/* Resume */}
      <section className="bg-stone-900 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-4xl font-bold mb-6">Résumé</h2>
            <ul className="space-y-4 text-stone-300">
              <li>Bassoonist — Example Symphony Orchestra</li>
              <li>MM Performance — Example Conservatory</li>
              <li>Guest Artist — Chamber Music Festival</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-stone-700 p-8">
            <h3 className="text-2xl font-semibold mb-4">Download CV</h3>
            <p className="text-stone-300 mb-6">
              Upload your PDF résumé and link it here.
            </p>
            <button className="px-6 py-3 rounded-2xl bg-white text-stone-900 hover:scale-105 transition">
              Download PDF
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-stone-100">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold">Contact</h2>
          <p className="text-lg text-stone-700">
            For lessons, collaborations, performances, or studio inquiries.
          </p>

          <div className="space-y-2 text-lg">
            <p>Email: matt@example.com</p>
            <p>Instagram: @mattbassoon</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 text-center py-8 text-sm">
        © 2026 Matt Bassoon
      </footer>
    </div>
  );
}

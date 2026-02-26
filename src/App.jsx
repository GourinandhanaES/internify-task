import Navbar from './components/Navbar';
import DomainSection from './components/DomainSection';
import HeroImages from './components/ImageSection';

export default function App() {
  const scrollToDomains = () => {
    document.getElementById('select-domain')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans">

      <Navbar />

      {/* Banner section */}
      <section className="hero-grid-bg relative">
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-26 flex flex-col items-center text-center">

          <div className="mb-6 inline-flex items-center gap-1.5 border border-gray-200 bg-blue-50 rounded-full px-4 py-1 text-md text-gray-500 shadow-sm">
            Aligned with <span className="font-bold text-blue-500">FYUGP</span> norms.
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-6xl font-semibold text-gray-900 tracking-tight mb-5">
            BUILD YOUR<br />
            SKILL{' '}
            <span className="text-blue-500 dashed-underline">PORTFOLIO</span>
          </h1>

          <p className="text-gray-500 text-base md:text-lg max-w-lg mb-10 leading-relaxed">
            Gain practical experience with real-world projects. Elevate your career with
            industry-relevant skills.
          </p>

          <button
            onClick={scrollToDomains}
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-700 transition-all text-white font-semibold text-lg px-7 py-2.5 rounded-xl border-2 border-blue-700 shadow-[5px_5px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            Start Internship <span className="text-xl">→</span>
          </button>

        </div>
      </section>

      <HeroImages />

      <DomainSection />

    </div>
  );
}

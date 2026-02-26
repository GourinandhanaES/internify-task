const DOMAIN_TAGS = {
    CS: 'Popular',
    MGMT: 'Student',
    COMMERCE: 'Student',
    ARTS: 'Student',
    GENERAL: 'Student',
};

const DOMAIN_DESCRIPTIONS = {
    CS: 'Internships in software, IT, AI, and engineering disciplines.',
    MGMT: 'Business and management roles for aspiring leaders.',
    COMMERCE: 'Finance, accounting, and commerce-focused opportunities.',
    ARTS: 'Opportunities in arts, science, humanities, and social studies.',
    GENERAL: 'Open to all streams — explore across every field.',
};

export default function DomainCard({ domain, onContinue, featured = false }) {
    const tag = featured ? 'Recommended' : (DOMAIN_TAGS[domain?.code] || 'Student');
    const description = featured
        ? 'Browse every available internship across all domains in one place.'
        : (DOMAIN_DESCRIPTIONS[domain?.code] || 'Explore internships in this domain.');
    const courses = domain?.courses || [];

    const handleContinue = (e) => {
        e.stopPropagation();
        onContinue(domain ?? null);
    };

    return (
        <div className="group border border-gray-200 p-6 flex flex-col justify-between min-h-[280px] bg-white transition-all duration-200 hover:bg-blue-500 hover:border-blue-500 hover:shadow-md hover:rounded-2xl">

            <div>

                <span className="inline-block text-xs font-medium text-gray-900 bg-blue-50 rounded-full px-3 py-1 mb-4 group-hover:text-blue-100 group-hover:bg-blue-600 transition-colors duration-200">
                    {tag}
                </span>


                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-200">
                    {featured ? 'Explore All' : domain.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-500 mb-4 leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                    {description}
                </p>


                {!featured && courses.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {courses.slice(0, 5).map((c) => (
                            <span
                                key={c._id}
                                className="text-xs text-gray-600 border border-gray-200 rounded-full px-2.5 py-0.5 group-hover:text-white group-hover:border-blue-300 transition-colors duration-200"
                            >
                                {c.name}
                            </span>
                        ))}
                        {courses.length > 5 && (
                            <span className="text-xs text-gray-400 border border-gray-200 rounded-full px-2.5 py-0.5 group-hover:text-blue-200 group-hover:border-blue-300 transition-colors duration-200">
                                +{courses.length - 5}
                            </span>
                        )}
                    </div>
                )}

      
                {featured && (
                    <span className="inline-block text-xs text-gray-400 border border-gray-200 rounded-full px-3 py-0.5 group-hover:text-blue-100 group-hover:border-blue-300 transition-colors duration-200">
                        Explore everything
                    </span>
                )}
            </div>

            <button
                onClick={handleContinue}
                className="mt-6 w-full border border-gray-200 text-blue-500 font-semibold text-sm py-2.5 rounded-xl bg-white transition-all duration-200 group-hover:bg-white group-hover:border-white group-hover:text-blue-600 group-hover:shadow-[5px_5px_0px_#000] group-hover:border-black group-hover:text-black group-hover:translate-x-[1px] group-hover:translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
            >
                Continue →
            </button>
        </div>
    );
}

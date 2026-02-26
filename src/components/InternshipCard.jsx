function truncate(text, maxLen = 110) {
    if (!text) return '';
    return text.length > maxLen ? text.slice(0, maxLen).trimEnd() + '…' : text;
}

function formatPrice(price) {
    if (!price && price !== 0) return 'Free';
    return `₹${Number(price).toLocaleString('en-IN')}`;
}

export default function InternshipCard({ internship }) {
    const { title, description, durationInDays, pricing } = internship;

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col">
            {/* Top accent bar */}
            <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

            <div className="p-5 flex flex-col flex-1">
                {/* Title */}
                <h4 className="text-base font-bold text-gray-900 mb-2 leading-snug">{title}</h4>

                {/* Description */}
                <p className="text-sm text-gray-500 mb-4 flex-1 leading-relaxed">
                    {truncate(description)}
                </p>

                {/* Footer: duration + price */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-gray-600">
                        <span className="text-base">🕑</span>
                        <span className="text-sm font-medium">{durationInDays} Days</span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-xs text-gray-400 leading-none">Starting from</span>
                        <span className="text-base font-bold text-indigo-600">{formatPrice(pricing)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

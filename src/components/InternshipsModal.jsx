import { useEffect } from 'react';
import { useInternships } from '../hooks/useInternships';

function truncate(text, maxLen = 120) {
    if (!text) return '';
    return text.length > maxLen ? text.slice(0, maxLen).trimEnd() + '…' : text;
}

function formatPrice(price) {
    if (!price && price !== 0) return 'Free';
    return `₹${Number(price).toLocaleString('en-IN')}`;
}

/* ── Skeleton rows ── */
function SkeletonRow() {
    return (
        <div className="flex items-start gap-4 p-4 border-b border-gray-100 last:border-0 animate-pulse">
            <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-full mb-1" />
                <div className="h-3 bg-gray-100 rounded w-4/5" />
            </div>
            <div className="text-right flex-shrink-0">
                <div className="h-3 bg-gray-100 rounded w-16 mb-1" />
                <div className="h-4 bg-gray-200 rounded w-14" />
            </div>
        </div>
    );
}

export default function InternshipsModal({ domain, onClose }) {
    const { internships, loading, error } = useInternships(domain?._id);
    

    // Close on Escape key
    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [onClose]);

    // Prevent body scroll while modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    return (
        /* Backdrop */
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            onClick={onClose}
        >
            {/* Modal box — stop click from closing */}
            <div
                className="relative bg-white w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">{domain?.name} Internships</h2>
                        {!loading && !error && internships.length > 0 && (
                            <p className="text-xs text-gray-400 mt-0.5">
                                {internships.length} internship{internships.length !== 1 ? 's' : ''} available
                            </p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-700 transition-colors text-xl font-semibold leading-none w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100"
                    >
                        ✕
                    </button>
                </div>

                {/* Scrollable list */}
                <div className="overflow-y-auto flex-1">
                    {/* Loading */}
                    {loading && (
                        <div>
                            {Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                            <p className="text-4xl mb-3">⚠️</p>
                            <p className="text-gray-500 font-medium">Failed to load internships</p>
                            <p className="text-sm text-gray-400 mt-1">{error}</p>
                        </div>
                    )}

                    {/* Empty */}
                    {!loading && !error && internships.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                            <p className="text-5xl mb-3">📭</p>
                            <p className="text-gray-600 font-semibold">No internships yet</p>
                            <p className="text-sm text-gray-400 mt-1">
                                Check back soon for {domain?.name} opportunities.
                            </p>
                        </div>
                    )}

                    {/* Internship rows */}
                    {!loading && !error && internships.map((item) => (
                        <div
                            key={item._id}
                            className="flex items-start justify-between gap-4 px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
                        >
                            <div className="flex-1 min-w-0">
                                {/* Top accent */}
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                                    <h4 className="font-semibold text-gray-900 text-sm truncate">{item.title}</h4>
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed pl-4">
                                    {truncate(item.description)}
                                </p>
                            </div>

                            {/* Right info */}
                            <div className="flex-shrink-0 text-right">
                                <p className="text-xs text-gray-400 mb-0.5">🕑 {item.durationInDays} days</p>
                                <p className="text-sm font-bold text-blue-600">{formatPrice(item.pricing)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
                    <button
                        onClick={onClose}
                        className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

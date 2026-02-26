import { useState } from 'react';
import { useDomains } from '../hooks/useDomains';
import DomainCard from './DomainCard';
import InternshipsModal from './InternshipsModal';

/* ── Skeleton ── */
function DomainSkeleton() {
    return Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="bg-white border border-gray-200 p-6 animate-pulse min-h-[280px] flex flex-col justify-between">
            <div>
                <div className="h-5 bg-gray-100 rounded-full w-24 mb-4" />
                <div className="h-6 bg-gray-200 rounded w-40 mb-2" />
                <div className="h-4 bg-gray-100 rounded w-full mb-1" />
                <div className="h-4 bg-gray-100 rounded w-4/5 mb-4" />
                <div className="flex gap-2">
                    <div className="h-5 bg-gray-100 rounded-full w-14" />
                    <div className="h-5 bg-gray-100 rounded-full w-14" />
                    <div className="h-5 bg-gray-100 rounded-full w-14" />
                </div>
            </div>
            <div className="h-10 bg-gray-100 rounded-xl mt-6" />
        </div>
    ));
}

/* ── Error ── */
function ErrorBox({ message }) {
    return (
        <div className="col-span-full py-16 text-center">
            <p className="text-4xl mb-3">⚠️</p>
            <p className="text-gray-500 font-medium">Failed to load domains</p>
            <p className="text-sm text-gray-400 mt-1">{message}</p>
        </div>
    );
}

export default function DomainSection() {
    const { domains, loading, error } = useDomains();
    const [modalDomain, setModalDomain] = useState(undefined); // undefined = closed

    const handleContinue = (domain) => {
        setModalDomain(domain); // null = Explore All (no category filter), object = specific domain
    };

    const closeModal = () => setModalDomain(undefined);

    return (
        <>
            <section id="select-domain" className="py-16 px-6 md:px-12 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Select Your <span className="text-blue-500">Domain!</span>
                        </h2>
                        <p className="text-gray-400 font-semibold text-sm md:text-base max-w-2xl mx-auto">
                            We'll curate the internship list based on your study field to find the perfect match.
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

                        {/* Featured "Explore All" card */}
                        {!loading && !error && (
                            <DomainCard
                                domain={null}
                                featured={true}
                                onContinue={handleContinue}
                            />
                        )}

                        {loading && <DomainSkeleton />}
                        {error && <ErrorBox message={error} />}

                        {!loading && !error && domains.map((domain) => (
                            <DomainCard
                                key={domain._id}
                                domain={domain}
                                onContinue={handleContinue}
                            />
                        ))}

                    </div>
                </div>
            </section>

            {/* Internships modal */}
            {modalDomain !== undefined && (
                <InternshipsModal
                    domain={modalDomain}
                    onClose={closeModal}
                />
            )}
        </>
    );
}

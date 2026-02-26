export default function Navbar() {
    return (
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">

                <a href="#" className="text-2xl font-black text-gray-900 tracking-tight">
                    Internify<span className="text-gray-900">.</span>
                </a>

                <nav className="hidden md:flex items-center gap-8">
                    <a
                        href="#select-domain"
                        className="text-md font-medium text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        Internships
                    </a>
                    <a
                        href="#"
                        className="text-md font-medium text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        About us
                    </a>
                </nav>

                {/* Login */}
                <button className="bg-blue-500 hover:bg-blue-700 transition-colors text-white text-sm font-semibold px-5 py-2 rounded-lg">
                    Login
                </button>
            </div>
        </header>
    );
}

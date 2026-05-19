import { Link } from "react-router-dom";

export const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black px-6">
            <div className="text-center">
                <h1 className="text-8xl md:text-9xl font-extrabold text-white drop-shadow-lg">
                    404
                </h1>

                <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-gray-200">
                    Page Not Found
                </h2>

                <p className="mt-3 text-gray-400 max-w-md mx-auto">
                    Sorry, the page you are looking for doesn’t exist or has been moved.
                </p>

                <div className="mt-8">
                    <Link
                        to="/"
                        className="inline-block rounded-2xl bg-white text-black px-6 py-3 font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-200"
                    >
                        Go Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};
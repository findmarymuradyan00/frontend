import { NavLink, Outlet } from "react-router-dom";

export const Layout = () => {

    const navLinkStyles = ({ isActive }: { isActive: boolean }) =>
    `relative px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide
    transition-all duration-500 ease-in-out transform
    ${
        isActive
            ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 scale-105"
            : "text-gray-300 hover:text-white hover:bg-white/10 hover:scale-105"
    }`;

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-black text-white">
            
            {/* Navbar */}
            <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10 shadow-2xl">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg">
                            M
                        </div>

                        <div>
                            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                                MyApp
                            </h1>

                            <p className="text-xs text-gray-400">
                                Modern Dashboard UI
                            </p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full p-2 shadow-inner">

                        <NavLink to="/" className={navLinkStyles}>
                            Home
                        </NavLink>

                        <NavLink to="/add" className={navLinkStyles}>
                            Add
                        </NavLink>

                        <NavLink to="/login" className={navLinkStyles}>
                            Login
                        </NavLink>

                        <NavLink to="/about" className={navLinkStyles}>
                            About
                        </NavLink>
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            <main className="max-w-7xl mx-auto px-6 py-10">
                <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 min-h-[80vh]">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
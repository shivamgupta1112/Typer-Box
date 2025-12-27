import React from "react";

const Footer = () => {
    return (
        <footer className="w-full py-8 mt-12 text-center text-gray-500 border-t border-white/5 bg-slate-950/50 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">

                {/* Links */}
                <div className="flex gap-6">
                    <a href="#" className="hover:text-blue-400 transition-colors">GitHub</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Discord</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
                </div>

                {/* Commands Hint */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg px-4 py-2 border border-white/5 shadow-sm">
                    <div className="flex items-center gap-2">
                        <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold text-gray-400 bg-slate-800 border border-gray-700 rounded-md">tab</kbd>
                        <span>- restart</span>
                    </div>
                    <div className="w-px h-4 bg-gray-700/50"></div>
                    <div className="flex items-center gap-2">
                        <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold text-gray-400 bg-slate-800 border border-gray-700 rounded-md">esc</kbd>
                        <span>- unfocus</span>
                    </div>
                </div>

                {/* Copyright */}
                <div>
                    &copy; {new Date().getFullYear()} Typer Box
                </div>
            </div>
        </footer>
    );
};

export default Footer;

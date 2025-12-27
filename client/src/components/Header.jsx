import React from "react";
// Removed useState as we use props now

const Header = ({ config, setConfig }) => {
    // config and setConfig are now props passed from App.jsx

    const toggleConfig = (key) => {
        setConfig(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const setCaseMode = (mode) => {
        setConfig(prev => ({ ...prev, caseMode: mode }));
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo and Brand */}
                    <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
                        <img
                            className="h-16 w-auto transition-transform duration-300 group-hover:scale-110"
                            src="/logo.png"
                            alt="Typer Box Logo"
                        />
                        <h1 className="hidden sm:block text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight group-hover:from-blue-300 group-hover:to-purple-400 transition-all duration-300">
                            Typer Box
                        </h1>
                    </div>

                    {/* Configuration Toolbar */}
                    <div className="flex items-center gap-2 sm:gap-6 bg-slate-800/50 px-3 sm:px-6 py-2 rounded-full border border-white/5 backdrop-blur-sm shadow-inner">

                        {/* Content Toggles */}
                        <div className="flex items-center gap-1 sm:gap-2 border-r border-white/10 pr-2 sm:pr-4">
                            <button
                                onClick={() => toggleConfig('includeAlphabets')}
                                className={`text-xs sm:text-sm font-bold px-2 py-1 rounded transition-all ${config.includeAlphabets ? 'bg-blue-500/20 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]' : 'text-gray-600 hover:text-gray-400'}`}
                                title="Include Alphabets"
                            >
                                Aa
                            </button>
                            <button
                                onClick={() => toggleConfig('includeNumbers')}
                                className={`text-xs sm:text-sm font-bold px-2 py-1 rounded transition-all ${config.includeNumbers ? 'bg-blue-500/20 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]' : 'text-gray-600 hover:text-gray-400'}`}
                                title="Include Numbers"
                            >
                                123
                            </button>
                            <button
                                onClick={() => toggleConfig('includeSymbols')}
                                className={`text-xs sm:text-sm font-bold px-2 py-1 rounded transition-all ${config.includeSymbols ? 'bg-blue-500/20 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]' : 'text-gray-600 hover:text-gray-400'}`}
                                title="Include Symbols"
                            >
                                #&
                            </button>
                        </div>

                        {/* Case Selector */}
                        <div className="hidden sm:flex items-center gap-1 border-r border-white/10 pr-4">
                            {[
                                { id: 'lower', label: 'aa' },
                                { id: 'mixed', label: 'Aa' }
                            ].map((mode) => (
                                <button
                                    key={mode.id}
                                    onClick={() => setCaseMode(mode.id)}
                                    className={`text-[10px] font-bold px-2 py-1 rounded transition-all ${config.caseMode === mode.id ? 'bg-purple-500/20 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.2)]' : 'text-gray-600 hover:text-gray-400'}`}
                                    title={`Case: ${mode.id}`}
                                >
                                    {mode.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-4">
                        <button className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">
                            <span className="sr-only">Profile</span>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shadow-inner border border-white/20">
                                U
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;
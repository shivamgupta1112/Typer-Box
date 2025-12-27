import React, { useState, useEffect, useRef } from "react";

const TypingArea = ({ textToType, onRestart }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [userInput, setUserInput] = useState("");
    const inputRef = useRef(null);

    // Timer State
    const [timeLeft, setTimeLeft] = useState(30);
    const [isActive, setIsActive] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    // Stats State
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(100);

    // Reset when text changes (new game)
    useEffect(() => {
        resetGame();
    }, [textToType]);

    // Timer Logic
    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            finishGame();
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const resetGame = () => {
        setUserInput("");
        setTimeLeft(30);
        setIsActive(false);
        setIsFinished(false);
        setWpm(0);
        setAccuracy(100);
        setIsFocused(true);
        inputRef.current?.focus();
    };

    const finishGame = () => {
        setIsActive(false);
        setIsFinished(true);
        inputRef.current?.blur();
    };

    const handleFocus = () => {
        if (!isFinished) {
            setIsFocused(true);
            inputRef.current?.focus();
        }
    };

    const handleBlur = () => {
        setIsFocused(false);
    };

    const extractWpm = () => {
        // Simple WPM calculation based on chars typed
        // Standard word length = 5 chars
        const timeElapsed = 30 - timeLeft;
        const netWPM = Math.round((userInput.length / 5) / (timeElapsed / 60));
        return Number.isFinite(netWPM) ? netWPM : 0;
    }

    const handleChange = (e) => {
        if (isFinished || timeLeft === 0) return;

        const val = e.target.value;
        const currentLength = val.length;

        // Prevent typing more than content
        if (currentLength > textToType.length) return;

        // Start Timer on first character
        if (!isActive && currentLength === 1) {
            setIsActive(true);
        }

        setUserInput(val);

        // Stats Loop
        const correctChars = val.split('').filter((char, i) => char === textToType[i]).length;
        const acc = val.length > 0 ? Math.round((correctChars / val.length) * 100) : 100;
        setAccuracy(acc);

        // Update WPM Live
        if (isActive && (30 - timeLeft) > 0) {
            const wpmCalc = Math.round((val.length / 5) / ((30 - timeLeft) / 60));
            setWpm(wpmCalc);
        }

        // Check if finished by length
        if (val.length === textToType.length) {
            finishGame();
        }
    };

    const handleManualRestart = () => {
        onRestart(); // Trigger parent to generate new text
        // Parent update will trigger useEffect to reset local state
    };

    return (
        <div className="w-full max-w-5xl mx-auto flex flex-col gap-8 relative">

            {/* Stats Bar */}
            <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="bg-slate-800/40 backdrop-blur-sm border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-300 hover:bg-slate-800/60 hover:border-blue-500/30 group">
                    <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider group-hover:text-blue-400 transition-colors">WPM</span>
                    <span className="text-2xl font-bold text-white mt-1 group-hover:scale-110 transition-transform duration-300">{wpm}</span>
                </div>
                <div className="bg-slate-800/40 backdrop-blur-sm border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-300 hover:bg-slate-800/60 hover:border-green-500/30 group">
                    <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider group-hover:text-green-400 transition-colors">Accuracy</span>
                    <span className="text-2xl font-bold text-white mt-1 group-hover:scale-110 transition-transform duration-300">{accuracy}%</span>
                </div>
                <div className={`bg-slate-800/40 backdrop-blur-sm border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-300 hover:bg-slate-800/60 hover:border-purple-500/30 group ${timeLeft < 10 ? 'border-red-500/50 animate-pulse' : ''}`}>
                    <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider group-hover:text-purple-400 transition-colors">Time</span>
                    <span className={`text-2xl font-bold mt-1 group-hover:scale-110 transition-transform duration-300 ${timeLeft < 10 ? 'text-red-400' : 'text-white'}`}>
                        {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                    </span>
                </div>
                <div className="bg-slate-800/40 backdrop-blur-sm border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-300 hover:bg-slate-800/60 hover:border-yellow-500/30 group">
                    <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider group-hover:text-yellow-400 transition-colors">Characters</span>
                    <span className="text-2xl font-bold text-white mt-1 group-hover:scale-110 transition-transform duration-300">{userInput.length}/{textToType.length}</span>
                </div>
            </div>

            {/* Typography Area */}
            <div
                className="relative bg-slate-900/50 rounded-2xl p-8 sm:p-12 min-h-[300px] border border-white/5 shadow-2xl backdrop-blur-sm cursor-text flex items-start justify-start flex-wrap content-start transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500/50"
                onClick={handleFocus}
            >
                {/* Blur Overlay when not focused */}
                {!isFocused && userInput.length === 0 && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/60 rounded-2xl backdrop-blur-[2px] transition-all duration-300 animate-in fade-in">
                        <div className="text-gray-400 flex items-center gap-2">
                            <span className="animate-pulse">Click or Press Any Key to Start</span>
                        </div>
                    </div>
                )}

                {/* Hidden Input for Logic */}
                <input
                    ref={inputRef}
                    type="text"
                    className="absolute opacity-0 top-0 left-0 w-full h-full cursor-default z-10"
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={userInput}
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck="false"
                />

                {/* Text Display */}
                <div className="font-mono text-2xl sm:text-3xl leading-relaxed text-gray-500 tracking-wide w-full break-words select-none pointer-events-none">
                    {textToType.split('').map((char, index) => {
                        let statusClass = "text-gray-600"; // default

                        if (index < userInput.length) {
                            statusClass = userInput[index] === char
                                ? "text-gray-100"
                                : "text-red-500 bg-red-500/10 rounded-sm"; // error
                        }

                        // Cursor Logic
                        const isCursor = index === userInput.length;

                        return (
                            <span key={index} className={`relative ${statusClass} transition-colors duration-100`}>
                                {isCursor && isFocused && (
                                    <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-blue-500 animate-pulse rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                                )}
                                {char}
                            </span>
                        );
                    })}
                </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center items-center gap-4 mt-4">
                <button
                    className="group flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-gray-400 hover:text-white rounded-lg transition-all border border-white/5 hover:border-white/20 shadow-lg active:scale-95"
                    onClick={handleManualRestart}
                    aria-label="Restart Test"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                    <span>Restart Test</span>
                </button>
            </div>

        </div>
    );
};

export default TypingArea;

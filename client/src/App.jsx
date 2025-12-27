import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import TypingArea from "./components/TypingArea";
import Footer from "./components/Footer";
import { generateContent } from "./utils/generateContent";

const App = () => {
  const [config, setConfig] = useState({
    includeAlphabets: true,
    includeNumbers: false,
    includeSymbols: false,
    caseMode: 'lower', // 'lower', 'mixed'
    priorityType: 'random'
  });

  const [textToType, setTextToType] = useState("");
  const [loading, setLoading] = useState(true);

  const loadContent = async () => {
    setLoading(true);
    try {
      const text = await generateContent(config);
      setTextToType(text);
    } catch (e) {
      console.error("Failed to generate content", e);
      setTextToType("The quick brown fox jumps over the lazy dog. Failed to load dynamic content."); // Fallback
    } finally {
      setLoading(false);
    }
  };

  // Regenerate content when config changes
  useEffect(() => {
    loadContent();
  }, [config]);

  const handleRestart = () => {
    loadContent();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white selection:bg-blue-500/30">
      <Header config={config} setConfig={setConfig} />

      <main className="flex-grow pt-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col justify-center">
        <TypingArea
          textToType={textToType}
          onRestart={handleRestart}
          config={config}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App;
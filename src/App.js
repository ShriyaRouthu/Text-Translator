import React, { useState } from "react";
import axios from "axios";

function App() {
  const [englishText, setEnglishText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Added Hindi + more languages
  const languages = [
    { code: "hi", name: "Hindi" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "it", name: "Italian" },
    { code: "ja", name: "Japanese" },
    { code: "zh", name: "Chinese" },
  ];

  const handleTranslate = async () => {
    if (!englishText.trim()) {
      setError("⚠️ Please enter some text to translate.");
      return;
    }

    setIsLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const apiKey = "c770fc2546mshb56be0a3417a0b3p14569bjsn42910b4af606";

      const options = {
        method: "POST",
        url: "https://text-translator2.p.rapidapi.com/translate",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": "text-translator2.p.rapidapi.com",
        },
        data: new URLSearchParams({
          source_language: "en",
          target_language: targetLanguage,
          text: englishText,
        }),
      };

      const response = await axios.request(options);
      setTranslatedText(response.data.data.translatedText);
    } catch (err) {
      setError("❌ Translation failed. Please try again later.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-200 to-pink-200 p-6">
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-200 w-full max-w-lg p-8 flex flex-col items-center space-y-6">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 drop-shadow-md">
          🌐 Text Translator
        </h1>
        <p className="text-gray-600 text-center mb-2">
          Translate English text into your favorite language instantly!
        </p>

        {/* Input Section */}
        <div className="w-full bg-indigo-50 border border-indigo-200 rounded-2xl p-5 shadow-inner">
          <label className="block text-indigo-800 font-semibold mb-2">
            Enter English Text:
          </label>
          <textarea
            className="w-full p-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none"
            rows="4"
            value={englishText}
            onChange={(e) => setEnglishText(e.target.value)}
            placeholder="Type something in English..."
          ></textarea>
        </div>

        {/* Language Selection */}
        <div className="w-full bg-purple-50 border border-purple-200 rounded-2xl p-5 shadow-inner">
          <label className="block text-purple-800 font-semibold mb-2">
            Select Target Language:
          </label>
          <select
            className="w-full p-3 border-2 border-purple-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-600 bg-red-100 border border-red-300 rounded-xl p-3 w-full text-center text-sm font-medium">
            {error}
          </p>
        )}

        {/* Translate Button */}
        <button
          className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-300"
          onClick={handleTranslate}
          disabled={isLoading}
        >
          {isLoading ? "Translating..." : "✨ Translate"}
        </button>

        {/* Output Box */}
        {translatedText && (
          <div className="w-full bg-green-50 border-2 border-green-200 rounded-2xl p-5 shadow-inner">
            <h2 className="text-xl font-semibold text-green-700 mb-2">
              🎯 Translated Text:
            </h2>
            <p className="text-gray-800 leading-relaxed">{translatedText}</p>
          </div>
        )}

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-4">
          Made with 💙 using React & RapidAPI
        </p>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const HowItWorksPage = () => {
  const [soilType, setSoilType] = useState("");
  const [N, setN] = useState("");
  const [K, setK] = useState("");
  const [P, setP] = useState("");
  const [ph, setPh] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [showAlternate, setShowAlternate] = useState(false);
  const [recommendedCrop, setRecommendedCrop] = useState("");
  const [alternateCrop, setAlternateCrop] = useState("");
  const [alternateInstructions, setAlternateInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [alternateFertilizerInstructions, setAlternateFertilizerInstructions] = useState({});


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/crop-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          N: parseFloat(N),
          P: parseFloat(P),
          K: parseFloat(K),
          temperature: parseFloat(temperature),
          humidity: parseFloat(humidity),
          ph: parseFloat(ph),
          rainfall: parseFloat(rainfall),
          soil_type: soilType,
          need_alternate: showAlternate,
        }),
      });

      if (!response.ok) throw new Error("Failed to get recommendation");

      const data = await response.json();
      setRecommendedCrop(data.crop);
      if (showAlternate && data.alternate_crop) {
        setAlternateCrop(data.alternate_crop);
        setAlternateInstructions(data.instructions || "");
        setAlternateFertilizerInstructions(data.fertilizer_instructions || {});
      } else {
        setAlternateCrop("");
        setAlternateInstructions("");
        setAlternateFertilizerInstructions({});
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred");
      setRecommendedCrop("");
      setAlternateCrop("");
      setAlternateInstructions("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">Crop Recommendation System</h1>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Input fields for soilType, N, P, K, ph, temperature, humidity, rainfall */}
                <div>
                  <label className="block text-sm font-medium mb-2">Soil Type</label>
                  <input
                    type="text"
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    placeholder="e.g., Loamy"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Repeat inputs similarly for other numeric fields with proper labels */}

                {/* Nitrogen */}
                <div>
                  <label className="block text-sm font-medium mb-2">Nitrogen Level (N)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={N}
                    onChange={(e) => setN(e.target.value)}
                    placeholder="e.g., 80"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Phosphorus */}
                <div>
                  <label className="block text-sm font-medium mb-2">Phosphorus Level (P)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={P}
                    onChange={(e) => setP(e.target.value)}
                    placeholder="e.g., 40"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Potassium */}
                <div>
                  <label className="block text-sm font-medium mb-2">Potassium Level (K)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={K}
                    onChange={(e) => setK(e.target.value)}
                    placeholder="e.g., 40"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Soil pH */}
                <div>
                  <label className="block text-sm font-medium mb-2">Soil pH</label>
                  <input
                    type="number"
                    step="0.1"
                    value={ph}
                    onChange={(e) => setPh(e.target.value)}
                    placeholder="e.g., 6.5"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Temperature */}
                <div>
                  <label className="block text-sm font-medium mb-2">Temperature (°C)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    placeholder="e.g., 25"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Humidity */}
                <div>
                  <label className="block text-sm font-medium mb-2">Humidity (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={humidity}
                    onChange={(e) => setHumidity(e.target.value)}
                    placeholder="e.g., 70"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Rainfall */}
                <div>
                  <label className="block text-sm font-medium mb-2">Rainfall (mm)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={rainfall}
                    onChange={(e) => setRainfall(e.target.value)}
                    placeholder="e.g., 200"
                    className="w-full border border-gray-300 dark:border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center space-x-3 pt-2 mb-4">
                <input
                  type="checkbox"
                  id="alternate"
                  checked={showAlternate}
                  onChange={(e) => setShowAlternate(e.target.checked)}
                  className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                />
                <label htmlFor="alternate" className="text-sm font-medium cursor-pointer">
                  Need alternate crop recommendation
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all shadow-md hover:shadow-lg"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  "Get Recommendation"
                )}
              </button>
            </form>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-lg p-6 mb-6 shadow-md">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Error</h3>
                  <p className="mt-1 text-sm text-red-700 dark:text-red-300">{error}</p>
                </div>
              </div>
            </div>
          )}

          {recommendedCrop && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700 rounded-lg p-6 mb-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 bg-green-100 dark:bg-green-800 rounded-full p-3">
                  <span className="text-3xl">🌾</span>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-1">Recommended Crop</h2>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">{recommendedCrop}</p>
                </div>
              </div>
            </div>
          )}

          {alternateCrop && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-6 shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-800 rounded-full p-3">
                  <span className="text-3xl">🌽</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-1">Alternate Crop Suggestion</h3>
                  <p className="text-xl font-bold text-blue-700 dark:text-blue-300">{alternateCrop}</p>
                </div>
              </div>

              {alternateInstructions && (
                <div className="mt-4 bg-white dark:bg-gray-800 rounded-md p-5 border border-blue-100 dark:border-blue-800">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Growing Instructions
                  </h4>
                  <pre className="whitespace-pre-wrap text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">{alternateInstructions}</pre>
                </div>
              )}
              {alternateFertilizerInstructions && Object.keys(alternateFertilizerInstructions).length > 0 && (
                <div className="mt-4 bg-white dark:bg-gray-800 rounded-md p-5 border border-blue-100 dark:border-blue-800">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Fertilizer Suggestions
                  </h4>
                  <ul className="list-disc pl-5">
                    {Object.entries(alternateFertilizerInstructions).map(([nutrient, instruction]) => (
                      <li key={nutrient} className="text-sm text-gray-600 dark:text-gray-300">{instruction}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorksPage;

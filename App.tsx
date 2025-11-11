
import React, { useState, useCallback, useMemo } from 'react';
import { analyzePlantImage } from './services/geminiService';
import { PlantAnalysis, HealthStatus } from './types';
import { UploadIcon } from './components/icons/UploadIcon';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { LeafIcon } from './components/icons/LeafIcon';
import { HeartbeatIcon } from './components/icons/HeartbeatIcon';
import { BugIcon } from './components/icons/BugIcon';
import { DropletIcon } from './components/icons/DropletIcon';
import { ShieldIcon } from './components/icons/ShieldIcon';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<PlantAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAnalysis(null);
      setError(null);
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onloadend = async () => {
        const base64Image = (reader.result as string).split(',')[1];
        if (base64Image) {
          const result = await analyzePlantImage(base64Image);
          setAnalysis(result);
        } else {
          throw new Error("Failed to convert image to base64.");
        }
        setIsLoading(false);
      };
      reader.onerror = () => {
        throw new Error("Error reading the image file.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setIsLoading(false);
    }
  }, [imageFile]);

  const statusStyles = useMemo(() => {
    if (!analysis) return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-300' };
    switch (analysis.healthStatus) {
      case HealthStatus.Healthy:
        return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' };
      case HealthStatus.NeedsAttention:
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' };
      case HealthStatus.Sick:
        return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-300' };
    }
  }, [analysis]);

  const ResultCard = ({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) => (
    <div className="bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-green-100">
      <div className="flex items-center mb-2">
        <div className="text-green-600 mr-3">{icon}</div>
        <h3 className="font-semibold text-gray-700">{title}</h3>
      </div>
      <p className="text-gray-600 text-sm">{content}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-green-50 text-gray-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex justify-center items-center gap-3">
            <LeafIcon className="w-10 h-10 text-green-600" />
            <h1 className="text-4xl sm:text-5xl font-bold text-green-800 tracking-tight">AI Plant Doctor</h1>
          </div>
          <p className="mt-2 text-lg text-green-700">Your personal botanist, powered by Gemini.</p>
        </header>

        <main>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="w-full">
                <label htmlFor="file-upload" className="cursor-pointer block w-full p-4 text-center border-2 border-dashed border-green-300 rounded-lg hover:bg-green-100 transition-colors">
                  {imageUrl ? (
                    <img src={imageUrl} alt="Plant preview" className="w-full h-64 object-cover rounded-md mx-auto" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-64">
                      <UploadIcon className="w-12 h-12 text-green-500" />
                      <span className="mt-2 font-medium text-green-700">Upload a plant photo</span>
                      <span className="text-sm text-gray-500">Click or drag & drop</span>
                    </div>
                  )}
                </label>
                <input id="file-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Get Your Diagnosis</h2>
                  <p className="text-gray-600 mb-4">Upload a clear photo of your plant's affected area to get an instant analysis and care tips.</p>
                  <button
                    onClick={handleAnalyzeClick}
                    disabled={!imageFile || isLoading}
                    className="flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all w-full md:w-auto"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        Analyze Plant
                      </>
                    )}
                  </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg">
              <strong>Error:</strong> {error}
            </div>
          )}

          {analysis && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">Diagnosis Result</h2>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-green-200">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold text-green-800">{analysis.plantName}</h3>
                  <div className={`mt-2 inline-flex items-center px-4 py-1 rounded-full text-lg font-semibold ${statusStyles.bg} ${statusStyles.text} ${statusStyles.border}`}>
                     <HeartbeatIcon className="w-5 h-5 mr-2" />
                    {analysis.healthStatus}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <ResultCard icon={<BugIcon />} title="Problem" content={analysis.problem} />
                  <ResultCard icon={<DropletIcon />} title="Remedy" content={analysis.remedy} />
                  <ResultCard icon={<ShieldIcon />} title="Preventive Tip" content={analysis.preventiveTip} />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;

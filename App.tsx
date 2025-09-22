
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { Header } from './components/Header';
import { LoadingIcon, SparklesIcon } from './components/Icons';
import { generateProfessionalImage } from './services/geminiService';
import type { ImageFile } from './types';
import { toBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [profession, setProfession] = useState<string>('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile({
          file: file,
          previewUrl: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
      setGeneratedImageUrl(null);
      setError(null);
    } else {
      setImageFile(null);
    }
  };

  const handleGenerateClick = useCallback(async () => {
    if (!imageFile || !profession.trim()) {
      setError('Please upload an image and enter a profession.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const base64Data = await toBase64(imageFile.file);
      const mimeType = imageFile.file.type;
      
      const newImageUrl = await generateProfessionalImage(base64Data, mimeType, profession);
      
      setGeneratedImageUrl(newImageUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, profession]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center">
      <Header />
      <main className="container mx-auto p-4 md:p-8 flex-grow w-full max-w-4xl">
        <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Left Column: Inputs */}
            <div className="flex flex-col space-y-6">
              <div>
                <label className="text-lg font-semibold text-indigo-300 mb-2 block">1. Upload Your Photo</label>
                <ImageUploader onImageUpload={handleImageUpload} />
              </div>
              
              <div>
                <label htmlFor="profession" className="text-lg font-semibold text-indigo-300 mb-2 block">2. Enter a Profession</label>
                <input
                  id="profession"
                  type="text"
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  placeholder="e.g., Astronaut, Doctor, Chef..."
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                />
              </div>

              <button
                onClick={handleGenerateClick}
                disabled={!imageFile || !profession.trim() || isLoading}
                className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <LoadingIcon />
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon />
                    Generate Portrait
                  </>
                )}
              </button>
            </div>

            {/* Right Column: Output */}
            <div className="flex flex-col">
               <label className="text-lg font-semibold text-indigo-300 mb-2 block">3. Your AI Portrait</label>
               <ResultDisplay
                  originalImageUrl={imageFile?.previewUrl ?? null}
                  generatedImageUrl={generatedImageUrl}
                  isLoading={isLoading}
                  error={error}
                />
            </div>

          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Powered by Google Gemini. Images are AI-generated and may not be perfect.</p>
      </footer>
    </div>
  );
};

export default App;

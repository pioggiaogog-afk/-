
import React from 'react';
import { LoadingSpinner, ErrorIcon, DownloadIcon } from './Icons';

interface ResultDisplayProps {
  originalImageUrl: string | null;
  generatedImageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  originalImageUrl,
  generatedImageUrl,
  isLoading,
  error,
}) => {
  const Placeholder = () => (
     <div className="flex flex-col items-center justify-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="font-semibold">Your generated image will appear here.</p>
        <p className="text-sm">Upload a photo and enter a profession to start.</p>
    </div>
  );

  return (
    <div className="relative w-full aspect-square bg-gray-900/50 rounded-lg flex items-center justify-center border border-gray-700 overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center z-10">
          <LoadingSpinner />
          <p className="mt-4 text-lg font-semibold animate-pulse">Generating your new career...</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="flex flex-col items-center justify-center text-red-400 p-4">
          <ErrorIcon />
          <p className="mt-2 font-semibold">An Error Occurred</p>
          <p className="text-sm text-center">{error}</p>
        </div>
      )}
      {!isLoading && !error && !generatedImageUrl && (
         originalImageUrl ? <img src={originalImageUrl} alt="Original" className="object-cover w-full h-full" /> : <Placeholder />
      )}
      {generatedImageUrl && !isLoading && !error && (
        <>
          <img src={generatedImageUrl} alt="Generated Portrait" className="object-cover w-full h-full" />
          <a
            href={generatedImageUrl}
            download="ai-career-portrait.png"
            className="absolute bottom-4 right-4 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
            aria-label="Download Image"
          >
            <DownloadIcon />
          </a>
        </>
      )}
    </div>
  );
};

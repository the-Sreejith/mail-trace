'use client';

import { useState } from 'react';
import { EmailAnalyzer } from '../components/EmailAnalyzer';
import { EmailResults } from '../components/EmailResults';

interface AnalysisResult {
  success: boolean;
  data: {
    receivingChain: Array<{
      server: string;
      timestamp: string;
      by: string;
      from: string;
    }>;
    espDetection: {
      esp: string;
      confidence: number;
      detectedBy: string[];
    };
    messageId: string;
    subject: string;
    timestamp: string;
  };
  processedAt: string;
  error?: string;
}

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
  };

  const handleReset = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            📧 Mail Tracer
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Analyze email headers to trace the path your emails take and identify the sender&apos;s ESP (Email Service Provider)
          </p>
        </header>

        <div className="max-w-6xl mx-auto">
          {!analysisResult ? (
            <EmailAnalyzer 
              onAnalysisComplete={handleAnalysisComplete}
              loading={loading}
              setLoading={setLoading}
            />
          ) : (
            <EmailResults 
              result={analysisResult}
              onReset={handleReset}
            />
          )}
        </div>

        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p>Built for Lucid Growth Assignment - Email Analysis Tool</p>
        </footer>
      </div>
    </div>
  );
}

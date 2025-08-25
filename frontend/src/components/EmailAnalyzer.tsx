'use client';

import { useState } from 'react';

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

interface EmailAnalyzerProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export function EmailAnalyzer({ onAnalysisComplete, loading, setLoading }: EmailAnalyzerProps) {
  const [rawHeaders, setRawHeaders] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!rawHeaders.trim()) {
      setError('Please paste the raw email headers');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/email/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rawHeaders: rawHeaders.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to analyze email');
      }

      if (result.success) {
        onAnalysisComplete(result);
      } else {
        setError(result.error || 'Failed to analyze email headers');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const exampleHeaders = `Delivered-To: user@gmail.com
Received: by 2002:a05:6a00:2187:b0:6fd:b1f4:d45f with SMTP id a7csp123456lrc;
        Thu, 25 Aug 2025 02:30:00 -0700 (PDT)
X-Received: by 2002:a17:906:8e4d:b0:9a7:9e8c:f2d1 with SMTP id t13-20020a1790680e4d00b009a79e8cf2d1mr12345678ejy.30.1724580600123;
        Thu, 25 Aug 2025 02:30:00 -0700 (PDT)
Return-Path: <noreply@example.com>
Received: from mail-ej1-f45.google.com (mail-ej1-f45.google.com. [209.85.218.45])
        by mx.google.com with ESMTPS id abc123def456ghi789
        for <user@gmail.com>; Thu, 25 Aug 2025 02:30:00 -0700 (PDT)
Message-ID: <CABc123def456@mail.gmail.com>
From: Example <noreply@example.com>
To: user@gmail.com
Subject: Test Email for Analysis`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          📋 Paste Email Headers
        </h2>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
            How to get raw email headers:
          </h3>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li><strong>Gmail:</strong> Open email → Three dots (⋮) → &quot;Show original&quot; → Copy headers</li>
            <li><strong>Outlook:</strong> Right-click email → &quot;View source&quot; → Copy headers</li>
            <li><strong>Yahoo:</strong> Open email → &quot;More&quot; → &quot;View raw message&quot; → Copy headers</li>
          </ul>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label 
            htmlFor="headers" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Raw Email Headers
          </label>
          <textarea
            id="headers"
            value={rawHeaders}
            onChange={(e) => setRawHeaders(e.target.value)}
            placeholder="Paste your raw email headers here..."
            className="w-full h-64 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
            disabled={loading}
          />
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading || !rawHeaders.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              '🔍 Analyze Email Headers'
            )}
          </button>
          
          <button
            type="button"
            onClick={() => setRawHeaders(exampleHeaders)}
            disabled={loading}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            📝 Use Example
          </button>
        </div>
      </form>
    </div>
  );
}
'use client';

interface ReceivingChain {
  server: string;
  timestamp: string;
  by: string;
  from: string;
}

interface ESPDetection {
  esp: string;
  confidence: number;
  detectedBy: string[];
}

interface EmailData {
  receivingChain: ReceivingChain[];
  espDetection: ESPDetection;
  messageId: string;
  subject: string;
  timestamp: string;
}

interface EmailResultsProps {
  result: {
    data: EmailData;
    processedAt: string;
  };
  onReset: () => void;
}

export function EmailResults({ result, onReset }: EmailResultsProps) {
  const { data } = result;

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 dark:text-green-400';
    if (confidence >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 80) return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800';
    if (confidence >= 60) return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800';
    return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              📊 Analysis Results
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Processed at {new Date(result.processedAt).toLocaleString()}
            </p>
          </div>
          <button
            onClick={onReset}
            className="mt-4 md:mt-0 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg transition-colors duration-200"
          >
            🔄 Analyze Another Email
          </button>
        </div>

        {/* Email Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Message ID</h3>
            <p className="text-sm font-mono bg-gray-50 dark:bg-gray-700 p-3 rounded-lg break-all">
              {data.messageId || 'N/A'}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Subject</h3>
            <p className="text-sm bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
              {data.subject || 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* ESP Detection */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          🏷️ Email Service Provider Detection
        </h3>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {data.espDetection.esp}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Detected Email Service Provider
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className={`inline-flex items-center px-4 py-2 rounded-full border text-sm font-medium ${getConfidenceBadge(data.espDetection.confidence)}`}>
                {Math.round(data.espDetection.confidence)}% Confidence
              </div>
            </div>
          </div>

          {data.espDetection.detectedBy.length > 0 && (
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
                Detection based on:
              </h5>
              <div className="flex flex-wrap gap-2">
                {data.espDetection.detectedBy.map((header, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium"
                  >
                    {header}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Receiving Chain */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          🚀 Email Journey (Receiving Chain)
        </h3>
        
        {data.receivingChain.length === 0 ? (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
            <p className="text-yellow-800 dark:text-yellow-200">
              No receiving chain data found in the email headers.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {data.receivingChain.map((hop, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 border border-gray-200 dark:border-gray-600 rounded-xl p-6"
              >
                {/* Step Number */}
                <div className="absolute -left-4 top-6 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>

                <div className="ml-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {hop.server}
                    </h4>
                    {hop.timestamp && (
                      <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 lg:mt-0">
                        {hop.timestamp}
                      </span>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {hop.from && (
                      <div>
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                          From Server
                        </span>
                        <p className="mt-1 text-sm font-mono bg-white dark:bg-gray-800 px-3 py-2 rounded border">
                          {hop.from}
                        </p>
                      </div>
                    )}
                    
                    {hop.by && (
                      <div>
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                          Received By
                        </span>
                        <p className="mt-1 text-sm font-mono bg-white dark:bg-gray-800 px-3 py-2 rounded border">
                          {hop.by}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Connector line */}
                {index < data.receivingChain.length - 1 && (
                  <div className="absolute -bottom-4 left-0 w-8 h-8 flex justify-center">
                    <div className="w-0.5 h-8 bg-blue-300 dark:bg-blue-600"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Technical Details */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          ⚙️ Technical Summary
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Total Hops
            </h4>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {data.receivingChain.length}
            </p>
          </div>
          
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">
              ESP Confidence
            </h4>
            <p className={`text-2xl font-bold ${getConfidenceColor(data.espDetection.confidence)}`}>
              {Math.round(data.espDetection.confidence)}%
            </p>
          </div>
          
          <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
            <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
              Detection Signals
            </h4>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {data.espDetection.detectedBy.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
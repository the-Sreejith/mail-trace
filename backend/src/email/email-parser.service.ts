import { Injectable } from '@nestjs/common';

export interface EmailHeaders {
  [key: string]: string | string[];
}

export interface ReceivingChain {
  server: string;
  timestamp: string;
  by: string;
  from: string;
}

export interface ESPDetectionResult {
  esp: string;
  confidence: number;
  detectedBy: string[];
}

export interface ParsedEmailData {
  receivingChain: ReceivingChain[];
  espDetection: ESPDetectionResult;
  rawHeaders: EmailHeaders;
  messageId: string;
  subject: string;
  timestamp: string;
}

@Injectable()
export class EmailParserService {
  parseRawHeaders(rawHeadersText: string): ParsedEmailData {
    const headers = this.parseHeadersText(rawHeadersText);
    const receivingChain = this.extractReceivingChain(headers);
    const espDetection = this.detectESP(headers);
    
    return {
      receivingChain,
      espDetection,
      rawHeaders: headers,
      messageId: this.extractHeader(headers, 'message-id') || '',
      subject: this.extractHeader(headers, 'subject') || '',
      timestamp: new Date().toISOString(),
    };
  }

  private parseHeadersText(rawText: string): EmailHeaders {
    const headers: EmailHeaders = {};
    const lines = rawText.split('\n');
    let currentHeader = '';
    let currentValue = '';

    for (let line of lines) {
      if (line.match(/^\s/) && currentHeader) {
        currentValue += ' ' + line.trim();
      } else if (line.includes(':')) {
        if (currentHeader) {
          this.addHeader(headers, currentHeader, currentValue);
        }
        const colonIndex = line.indexOf(':');
        currentHeader = line.substring(0, colonIndex).toLowerCase().trim();
        currentValue = line.substring(colonIndex + 1).trim();
      }
    }

    if (currentHeader) {
      this.addHeader(headers, currentHeader, currentValue);
    }

    return headers;
  }

  private addHeader(headers: EmailHeaders, key: string, value: string): void {
    if (headers[key]) {
      if (Array.isArray(headers[key])) {
        (headers[key] as string[]).push(value);
      } else {
        headers[key] = [headers[key] as string, value];
      }
    } else {
      headers[key] = value;
    }
  }

  private extractHeader(headers: EmailHeaders, key: string): string | null {
    const value = headers[key];
    if (!value) return null;
    return Array.isArray(value) ? value[0] : value;
  }

  private extractReceivingChain(headers: EmailHeaders): ReceivingChain[] {
    const receivedHeaders = headers['received'];
    if (!receivedHeaders) return [];

    const receivedArray = Array.isArray(receivedHeaders) ? receivedHeaders : [receivedHeaders];
    
    return receivedArray.map((received, index) => {
      const fromMatch = received.match(/from\s+([^\s]+)/i);
      const byMatch = received.match(/by\s+([^\s]+)/i);
      const timestampMatch = received.match(/;\s*(.+)$/);

      return {
        server: `Hop ${index + 1}`,
        timestamp: timestampMatch ? timestampMatch[1].trim() : '',
        by: byMatch ? byMatch[1] : '',
        from: fromMatch ? fromMatch[1] : '',
      };
    });
  }

  private detectESP(headers: EmailHeaders): ESPDetectionResult {
    const detectionRules = [
      {
        esp: 'Gmail',
        patterns: [
          { header: 'received', pattern: /gmail\.com/i },
          { header: 'message-id', pattern: /@gmail\.com/i },
          { header: 'x-google-smtp-source', pattern: /.+/ },
        ]
      },
      {
        esp: 'Outlook/Hotmail',
        patterns: [
          { header: 'received', pattern: /(outlook|hotmail)\.com/i },
          { header: 'message-id', pattern: /@(outlook|hotmail)\.com/i },
          { header: 'x-microsoft-antispam', pattern: /.+/ },
        ]
      },
      {
        esp: 'Amazon SES',
        patterns: [
          { header: 'received', pattern: /amazonses\.com/i },
          { header: 'x-ses-', pattern: /.+/ },
          { header: 'x-amz-', pattern: /.+/ },
        ]
      },
      {
        esp: 'SendGrid',
        patterns: [
          { header: 'received', pattern: /sendgrid\.com/i },
          { header: 'x-sg-', pattern: /.+/ },
        ]
      },
      {
        esp: 'Mailgun',
        patterns: [
          { header: 'received', pattern: /mailgun/i },
          { header: 'x-mailgun', pattern: /.+/ },
        ]
      },
      {
        esp: 'Zoho Mail',
        patterns: [
          { header: 'received', pattern: /zoho\.com/i },
          { header: 'message-id', pattern: /@zoho\.com/i },
        ]
      },
      {
        esp: 'Yahoo Mail',
        patterns: [
          { header: 'received', pattern: /yahoo\.com/i },
          { header: 'message-id', pattern: /@yahoo\.com/i },
        ]
      }
    ];

    let bestMatch: ESPDetectionResult = { esp: 'Unknown', confidence: 0, detectedBy: [] };

    for (const rule of detectionRules) {
      let matchCount = 0;
      const detectedBy: string[] = [];

      for (const pattern of rule.patterns) {
        const headerValue = headers[pattern.header];
        if (headerValue) {
          const valueToCheck = Array.isArray(headerValue) 
            ? headerValue.join(' ') 
            : headerValue;
          
          if (pattern.pattern.test(valueToCheck)) {
            matchCount++;
            detectedBy.push(pattern.header);
          }
        }
      }

      const confidence = matchCount / rule.patterns.length;
      if (confidence > bestMatch.confidence) {
        bestMatch = {
          esp: rule.esp,
          confidence: confidence * 100,
          detectedBy,
        };
      }
    }

    return bestMatch;
  }
}
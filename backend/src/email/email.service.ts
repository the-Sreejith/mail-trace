import { Injectable } from '@nestjs/common';
import { EmailParserService, ParsedEmailData } from './email-parser.service';

export interface EmailAnalysisRequest {
  rawHeaders: string;
}

export interface EmailAnalysisResponse {
  id: string;
  success: boolean;
  data?: ParsedEmailData;
  error?: string;
  processedAt: string;
}

@Injectable()
export class EmailService {
  private emailStorage: Map<string, ParsedEmailData> = new Map();

  constructor(private readonly emailParserService: EmailParserService) {}

  async analyzeEmail(request: EmailAnalysisRequest): Promise<EmailAnalysisResponse> {
    try {
      const parsedData = this.emailParserService.parseRawHeaders(request.rawHeaders);
      const id = this.generateId();
      
      this.emailStorage.set(id, parsedData);

      return {
        id,
        success: true,
        data: parsedData,
        processedAt: new Date().toISOString(),
      };
    } catch (error) {
      return {
        id: this.generateId(),
        success: false,
        error: error.message || 'Failed to parse email headers',
        processedAt: new Date().toISOString(),
      };
    }
  }

  async getEmailAnalysis(id: string): Promise<ParsedEmailData | null> {
    return this.emailStorage.get(id) || null;
  }

  async getAllAnalyses(): Promise<Array<{ id: string; data: ParsedEmailData }>> {
    const results: Array<{ id: string; data: ParsedEmailData }> = [];
    for (const [id, data] of this.emailStorage.entries()) {
      results.push({ id, data });
    }
    return results.sort((a, b) => 
      new Date(b.data.timestamp).getTime() - new Date(a.data.timestamp).getTime()
    );
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
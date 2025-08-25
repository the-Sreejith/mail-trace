import { Controller, Post, Get, Body, Param, HttpStatus, HttpException } from '@nestjs/common';
import { EmailService, type EmailAnalysisRequest } from './email.service';

@Controller('api/email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('analyze')
  async analyzeEmail(@Body() request: EmailAnalysisRequest) {
    if (!request.rawHeaders || request.rawHeaders.trim() === '') {
      throw new HttpException('Raw headers are required', HttpStatus.BAD_REQUEST);
    }

    return await this.emailService.analyzeEmail(request);
  }

  @Get('analysis/:id')
  async getAnalysis(@Param('id') id: string) {
    const analysis = await this.emailService.getEmailAnalysis(id);
    
    if (!analysis) {
      throw new HttpException('Analysis not found', HttpStatus.NOT_FOUND);
    }

    return analysis;
  }

  @Get('analyses')
  async getAllAnalyses() {
    return await this.emailService.getAllAnalyses();
  }
}
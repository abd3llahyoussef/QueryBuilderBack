import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import { GroqService } from './groq.service';
import type { Request } from 'express';
import { AuthGuard } from './../../Guards/auth.guard';

@Controller('groq')
export class GroqController {
  constructor() {}

  @Post('chat')
  @UseGuards(AuthGuard)
  async chat(@Req() req: Request) {
    const { prompt } = req.body as { prompt: string };
    if (!prompt) {
      throw new Error('Missing prompt in request body');
    }
    return await new GroqService().chat(prompt);
  }
}

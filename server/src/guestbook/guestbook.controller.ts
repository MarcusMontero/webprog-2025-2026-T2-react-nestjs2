import { Controller, Get, Post, Body } from '@nestjs/common';
import { GuestbookService } from './guestbook.service';

@Controller('guestbook')
export class GuestbookController {
  constructor(private readonly guestbookService: GuestbookService) {}

  @Get()
  async findAll() {
    return this.guestbookService.getPosts();
  }

  @Post()
  async create(@Body() body: { content: string; author?: string }) {
    return this.guestbookService.createPost(body.content, body.author);
  }
}

import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AddBookDto, GoalDto, ProgressDto } from './library.dto';
import { LibraryService } from './library.service';

type AuthReq = { user: { id: number } };

@Controller()
export class LibraryController {
  constructor(private library: LibraryService) {}

  @Get('books')
  books() { return this.library.books(); }

  @Get('reading-list') @UseGuards(JwtAuthGuard)
  list(@Req() req: AuthReq) { return this.library.list(req.user.id); }

  @Post('reading-list') @UseGuards(JwtAuthGuard)
  add(@Req() req: AuthReq, @Body() dto: AddBookDto) {
    return this.library.add(req.user.id, dto.bookId);
  }

  @Patch('reading-list/:id') @UseGuards(JwtAuthGuard)
  progress(@Req() req: AuthReq, @Param('id', ParseIntPipe) id: number, @Body() dto: ProgressDto) {
    return this.library.progress(req.user.id, id, dto.currentPage);
  }

  @Delete('reading-list/:id') @HttpCode(204) @UseGuards(JwtAuthGuard)
  remove(@Req() req: AuthReq, @Param('id', ParseIntPipe) id: number) {
    return this.library.remove(req.user.id, id);
  }

  @Patch('goal') @UseGuards(JwtAuthGuard)
  goal(@Req() req: AuthReq, @Body() dto: GoalDto) {
    return this.library.setGoal(req.user.id, dto.goal);
  }
}

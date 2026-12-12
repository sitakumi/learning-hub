import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LibraryService {
  constructor(private prisma: PrismaService) {}

  books() {
    return this.prisma.book.findMany({ orderBy: { title: 'asc' } });
  }

  async list(userId: number) {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
    const items = await this.prisma.readingListItem.findMany({
      where: { userId }, include: { book: true }, orderBy: { createdAt: 'desc' },
    });
    const completed = items.filter((i) => i.status === 'COMPLETED').length;
    return { goal: user.readingGoal, completed, items };
  }

  async add(userId: number, bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new NotFoundException('Book not found');
    return this.prisma.readingListItem.upsert({
      where: { userId_bookId: { userId, bookId } },
      create: { userId, bookId },
      update: {},
    });
  }

  async progress(userId: number, id: number, currentPage: number) {
    const item = await this.prisma.readingListItem.findFirst({
      where: { id, userId }, include: { book: true },
    });
    if (!item) throw new NotFoundException('Item not found');
    if (currentPage > item.book.totalPages) {
      throw new BadRequestException('Page exceeds book length');
    }
    const status = currentPage === item.book.totalPages
      ? 'COMPLETED' : currentPage > 0 ? 'READING' : 'WANT_TO_READ';
    return this.prisma.readingListItem.update({ where: { id }, data: { currentPage, status } });
  }

  async remove(userId: number, id: number) {
    const { count } = await this.prisma.readingListItem.deleteMany({ where: { id, userId } });
    if (!count) throw new NotFoundException('Item not found');
  }

  async setGoal(userId: number, goal: number) {
    await this.prisma.user.update({ where: { id: userId }, data: { readingGoal: goal } });
    return { goal };
  }
}

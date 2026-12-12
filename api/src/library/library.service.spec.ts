import { LibraryService } from './library.service';

describe('LibraryService.progress', () => {
  const prisma = { readingListItem: { findFirst: jest.fn(), update: jest.fn() } };
  const service = new LibraryService(prisma as any);
  const item = { id: 1, book: { totalPages: 100 } };

  beforeEach(() => jest.resetAllMocks());

  it('marks a finished book as COMPLETED', async () => {
    prisma.readingListItem.findFirst.mockResolvedValue(item);
    await service.progress(1, 1, 100);
    expect(prisma.readingListItem.update).toHaveBeenCalledWith({
      where: { id: 1 }, data: { currentPage: 100, status: 'COMPLETED' },
    });
  });

  it('rejects a page beyond the book length', async () => {
    prisma.readingListItem.findFirst.mockResolvedValue(item);
    await expect(service.progress(1, 1, 101)).rejects.toThrow('Page exceeds book length');
  });

  it('rejects an item the user does not own', async () => {
    prisma.readingListItem.findFirst.mockResolvedValue(null);
    await expect(service.progress(2, 1, 10)).rejects.toThrow('Item not found');
  });
});

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const books = [
  { isbn: '9780674729018', title: 'Make It Stick', author: 'Peter C. Brown, Henry L. Roediger III, Mark A. McDaniel', genre: 'Learning', totalPages: 336 },
  { isbn: '9780399165245', title: 'A Mind for Numbers', author: 'Barbara Oakley', genre: 'Learning', totalPages: 336 },
  { isbn: '9780345472328', title: 'Mindset', author: 'Carol S. Dweck', genre: 'Psychology', totalPages: 320 },
  { isbn: '9780735211292', title: 'Atomic Habits', author: 'James Clear', genre: 'Productivity', totalPages: 320 },
  { isbn: '9781455586691', title: 'Deep Work', author: 'Cal Newport', genre: 'Productivity', totalPages: 304 },
  { isbn: '9780826412768', title: 'Pedagogy of the Oppressed', author: 'Paulo Freire', genre: 'Education', totalPages: 183 },
  { isbn: '9780316322409', title: 'I Am Malala', author: 'Malala Yousafzai, Christina Lamb', genre: 'Biography', totalPages: 327 },
  { isbn: '9780061730320', title: 'The Boy Who Harnessed the Wind', author: 'William Kamkwamba, Bryan Mealer', genre: 'Biography', totalPages: 273 },
];

async function main() {
  for (const book of books) {
    const data = {
      ...book,
      coverUrl: `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`,
    };
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: data,
      create: data,
    });
  }
  console.log(`Seeded ${books.length} books`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
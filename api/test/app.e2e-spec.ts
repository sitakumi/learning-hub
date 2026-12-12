import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('API (e2e)', () => {
  let app: INestApplication;
  const prisma = { book: { findMany: jest.fn().mockResolvedValue([{ id: 1, title: 'Mindset' }]) } };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService).useValue(prisma).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() => app.close());

  it('lists books', () =>
    request(app.getHttpServer()).get('/books').expect(200, [{ id: 1, title: 'Mindset' }]));

  it('protects the reading list', () =>
    request(app.getHttpServer()).get('/reading-list').expect(401));

  it('validates registration', () =>
    request(app.getHttpServer()).post('/auth/register').send({ email: 'bad' }).expect(400));
});

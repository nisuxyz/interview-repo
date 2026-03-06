import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Tasks API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // Health check (always passes)

  it('GET /health should return 200', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200);
  });

  // Validation (passes after Task 2a)

  it('GET /tasks without projectId should return 400', () => {
    return request(app.getHttpServer())
      .get('/tasks')
      .expect(400);
  });

  // Happy path (passes after Task 2a)

  it('GET /tasks?projectId=1 should return project 1 tasks', () => {
    return request(app.getHttpServer())
      .get('/tasks?projectId=1')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
        for (const task of res.body) {
          expect(task.projectId).toBe(1);
        }
      });
  });

  it('GET /tasks?projectId=1&status=open should filter by status', () => {
    return request(app.getHttpServer())
      .get('/tasks?projectId=1&status=open')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        for (const task of res.body) {
          expect(task.status).toBe('open');
          expect(task.projectId).toBe(1);
        }
      });
  });

  // Role check (passes after Tasks 2b + 2c)

  it('GET /tasks with unauthorized role should return 403', () => {
    return request(app.getHttpServer())
      .get('/tasks?projectId=1')
      .set('x-user-role', 'guest')
      .expect(403);
  });
});

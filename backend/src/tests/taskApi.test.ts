import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import taskRoutes from '../routes/taskRoutes';
import { TaskArea } from '../models/Task';

const app = express();
app.use(express.json());
app.use('/api/tasks', taskRoutes);

// We won't strictly connect to a real DB during this lightweight test demo,
// so we mock the Mongoose save/find methods or use an in-memory DB in a real scenario.
// For the sake of this test structure, we'll spy on Mongoose model methods.
import Task from '../models/Task';

jest.mock('../models/Task');

describe('Task API Endpoints', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should get all tasks', async () => {
        (Task.find as jest.Mock).mockResolvedValue([{ title: 'Test Task' }]);

        const response = await request(app).get('/api/tasks');

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(1);
        expect(response.body[0].title).toBe('Test Task');
    });

    it('should create a new task with valid properties', async () => {
        const fakeCreatedTask = { title: 'New Valid Task', area: TaskArea.CODING, isPinned: false };

        // Mock the Mongoose instance method "save"
        jest.spyOn(Task.prototype, 'save').mockResolvedValue(fakeCreatedTask as any);

        const response = await request(app)
            .post('/api/tasks')
            .send({
                title: 'New Valid Task',
                description: 'Testing',
                area: TaskArea.CODING,
                position: { x: 0, y: 0 }
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe('New Valid Task');
    });

    it('should reject creating a task with an invalid area', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Invalid Area Task',
                description: 'Testing',
                area: 'Random Unknown Area',
                position: { x: 0, y: 0 }
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Invalid Task Area');
    });
});

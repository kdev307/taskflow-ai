import { BadRequestException, NotFoundException } from '@nestjs/common';
import { createTaskSchema, taskQuerySchema } from '@taskflow/shared';
import { TasksService } from './tasks.service';
import type { PrismaService } from '../../prisma/prisma.service';

const projectId = '8ca34c53-d358-47d8-be11-4e5983b3902b';

function setup() {
  const prisma = {
    project: { findFirst: jest.fn() },
    task: {
      findMany: jest.fn().mockResolvedValue([]),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    softDelete: jest.fn(),
  };
  return { prisma, service: new TasksService(prisma as unknown as PrismaService) };
}

describe('TasksService', () => {
  it('rejects a task whose project does not exist', async () => {
    const { prisma, service } = setup();
    prisma.project.findFirst.mockResolvedValue(null);

    const data = createTaskSchema.parse({ title: 'Task', projectId });

    await expect(service.create(data)).rejects.toThrow(BadRequestException);
    expect(prisma.task.create).not.toHaveBeenCalled();
  });

  it('combines filters and hides deleted tasks and projects', async () => {
    const { prisma, service } = setup();

    await service.findAll(
      taskQuerySchema.parse({ search: 'api', status: 'TODO', priority: 'HIGH', projectId }),
    );

    expect(prisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          deletedAt: null,
          project: { deletedAt: null },
          title: { contains: 'api', mode: 'insensitive' },
          status: 'TODO',
          priority: 'HIGH',
          projectId,
        },
        orderBy: { createdAt: 'desc' },
      }),
    );
  });

  it('puts tasks without a due date last when sorting by due date', async () => {
    const { prisma, service } = setup();

    await service.findAll(taskQuerySchema.parse({ sortBy: 'dueDate', sortOrder: 'asc' }));

    expect(prisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ orderBy: { dueDate: { sort: 'asc', nulls: 'last' } } }),
    );
  });

  it('soft deletes a task', async () => {
    const { prisma, service } = setup();
    prisma.task.findFirst.mockResolvedValue({ id: 't1' });

    await expect(service.remove('t1')).resolves.toEqual({ id: 't1', deleted: true });
    expect(prisma.softDelete).toHaveBeenCalledWith('task', 't1');
  });

  it('throws NotFoundException for a missing task', async () => {
    const { prisma, service } = setup();
    prisma.task.findFirst.mockResolvedValue(null);

    await expect(service.findOne('x')).rejects.toThrow(NotFoundException);
    await expect(service.updateStatus('x', { status: 'TODO' })).rejects.toThrow(NotFoundException);
    await expect(service.remove('x')).rejects.toThrow(NotFoundException);
  });
});

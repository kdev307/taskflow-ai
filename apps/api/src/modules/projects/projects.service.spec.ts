import { NotFoundException } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import type { PrismaService } from '../../prisma/prisma.service';

const now = new Date('2026-01-01T00:00:00.000Z');
const project = {
  id: 'p1',
  name: 'Website',
  description: null,
  status: 'ACTIVE',
  createdAt: now,
  updatedAt: now,
  deletedAt: null,
};

function setup() {
  const prisma = {
    project: { findMany: jest.fn(), findFirst: jest.fn(), update: jest.fn() },
    cascadeSoftDeleteProject: jest.fn(),
  };
  return { prisma, service: new ProjectsService(prisma as unknown as PrismaService) };
}

describe('ProjectsService', () => {
  it('lists only non-deleted projects, with task counts', async () => {
    const { prisma, service } = setup();
    prisma.project.findMany.mockResolvedValue([
      { ...project, _count: { tasks: 3 }, tasks: [{ id: 't1' }] },
    ]);

    const [result] = await service.findAll();

    expect(prisma.project.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { deletedAt: null } }),
    );
    expect(result).toMatchObject({ id: 'p1', taskCount: 3, completedTaskCount: 1 });
    expect(result).not.toHaveProperty('deletedAt');
  });

  it('updates only the fields it is given', async () => {
    const { prisma, service } = setup();
    prisma.project.findFirst.mockResolvedValue(project);
    prisma.project.update.mockResolvedValue({ ...project, name: 'New' });

    await service.update('p1', { name: 'New' });

    expect(prisma.project.update).toHaveBeenCalledWith({
      where: { id: 'p1' },
      data: { name: 'New' },
    });
  });

  it('soft deletes a project together with its tasks', async () => {
    const { prisma, service } = setup();
    prisma.project.findFirst.mockResolvedValue(project);

    await expect(service.remove('p1')).resolves.toEqual({ id: 'p1', deleted: true });
    expect(prisma.cascadeSoftDeleteProject).toHaveBeenCalledWith('p1');
  });

  it('throws NotFoundException for a missing project', async () => {
    const { prisma, service } = setup();
    prisma.project.findFirst.mockResolvedValue(null);

    await expect(service.findOne('x')).rejects.toThrow(NotFoundException);
    await expect(service.update('x', { name: 'New' })).rejects.toThrow(NotFoundException);
    await expect(service.remove('x')).rejects.toThrow(NotFoundException);
    expect(prisma.cascadeSoftDeleteProject).not.toHaveBeenCalled();
  });
});

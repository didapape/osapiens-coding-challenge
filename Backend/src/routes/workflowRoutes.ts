import { Router } from 'express';
import { AppDataSource } from '../data-source';
import { Workflow } from '../models/Workflow';
import { Task } from '../models/Task';
import { TaskStatus } from '../workers/taskRunner';

const router = Router();

router.get('/:id/status', async (req, res) => {
    const { id } = req.params;
    const workflowRepository = AppDataSource.getRepository(Workflow);
    const taskRepository = AppDataSource.getRepository(Task);

    try {
        const workflow = await workflowRepository.findOne({ where: { workflowId: id } });

        if (!workflow) {
            res.status(404).json({ message: 'Workflow not found' });
            return;
        }

        const tasks = await taskRepository.find({ where: { workflow: { workflowId: id } } });
        const completedTasks = tasks.filter(t => t.status === TaskStatus.Completed).length;

        res.json({
            workflowId: workflow.workflowId,
            status: workflow.status,
            completedTasks,
            totalTasks: tasks.length
        });
        return;
    } catch (error) {
        console.error('Error fetching workflow status:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/:id/results', async (req, res) => {
    const { id } = req.params;
    const workflowRepository = AppDataSource.getRepository(Workflow);

    try {
        const workflow = await workflowRepository.findOne({ where: { workflowId: id } });

        if (!workflow) {
            res.status(404).json({ message: 'Workflow not found' });
            return;
        }

        if (workflow.status !== 'completed') {
            res.status(400).json({ message: 'Workflow is not yet completed', status: workflow.status });
            return;
        }

        res.json({
            workflowId: workflow.workflowId,
            status: workflow.status,
            finalResult: workflow.finalResult ? JSON.parse(workflow.finalResult) : null
        });
    } catch (error) {
        console.error('Error fetching workflow results:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default router;

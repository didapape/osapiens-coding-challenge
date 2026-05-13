import { Job } from './Job';
import { Task } from '../models/Task';
import { AppDataSource } from '../data-source';

export class ReportGenerationJob implements Job {
    async run(task: Task): Promise<any> {
        console.log(`Generating report for workflow ${task.workflow.workflowId}...`);

        const taskRepository = AppDataSource.getRepository(Task);
        // Ensure we load the workflow's tasks
        const allTasks = await taskRepository.find({
            where: { workflow: { workflowId: task.workflow.workflowId } },
            order: { stepNumber: 'ASC' }
        });

        const report = {
            workflowId: task.workflow.workflowId,
            tasks: allTasks.map(t => ({
                taskId: t.taskId,
                type: t.taskType,
                output: t.output ? JSON.parse(t.output) : null,
                status: t.status
            })),
            finalReport: "Aggregated data and results"
        };

        console.log(`Report generated for workflow ${task.workflow.workflowId}`);
        return report;
    }
}

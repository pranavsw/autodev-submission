import { ParsedRequirements, Task, AgentLog } from '../types';
import { v4 as uuidv4 } from 'uuid';

/**
 * Planning Agent - Generates modular task breakdown from parsed requirements
 */
export class PlanningAgent {
    /**
     * Generate task breakdown from parsed requirements
     */
    async generateTasks(requirements: ParsedRequirements): Promise<{ tasks: Task[]; logs: AgentLog[] }> {
        const logs: AgentLog[] = [];
        const tasks: Task[] = [];

        logs.push(this.createLog('started', 'Analyzing requirements for task breakdown'));
        await this.delay(600);

        // Generate database tasks
        if (requirements.entities.length > 0) {
            const dbTask = this.createDatabaseTask(requirements);
            tasks.push(dbTask);
            logs.push(this.createLog('in-progress', `Created database task: ${dbTask.title}`, { taskId: dbTask.id }));
            await this.delay(400);
        }

        // Generate backend tasks
        if (requirements.actions.length > 0) {
            const backendTask = this.createBackendTask(requirements);
            tasks.push(backendTask);
            logs.push(this.createLog('in-progress', `Created backend task: ${backendTask.title}`, { taskId: backendTask.id }));
            await this.delay(400);
        }

        // Generate frontend tasks
        const frontendTask = this.createFrontendTask(requirements);
        tasks.push(frontendTask);
        logs.push(this.createLog('in-progress', `Created frontend task: ${frontendTask.title}`, { taskId: frontendTask.id }));
        await this.delay(400);

        // Generate testing tasks
        const testingTask = this.createTestingTask(requirements, tasks);
        tasks.push(testingTask);
        logs.push(this.createLog('in-progress', `Created testing task: ${testingTask.title}`, { taskId: testingTask.id }));
        await this.delay(400);

        logs.push(this.createLog('completed', `Task breakdown completed: ${tasks.length} tasks generated`, { taskCount: tasks.length }));

        return { tasks, logs };
    }

    private createDatabaseTask(requirements: ParsedRequirements): Task {
        return {
            id: uuidv4(),
            title: 'Design and Implement Database Schema',
            description: `Create database schema for entities: ${requirements.entities.join(', ')}. Include migrations and seed data.`,
            type: 'Database',
            estimatedHours: 4,
            dependencies: [],
            acceptanceCriteria: [
                'Database schema created with all required tables',
                'Migration scripts generated',
                'Foreign key relationships defined',
                'Indexes created for performance'
            ],
            status: 'pending'
        };
    }

    private createBackendTask(requirements: ParsedRequirements): Task {
        const dbTaskId = uuidv4(); // In real scenario, would reference actual DB task
        return {
            id: uuidv4(),
            title: 'Implement Backend API Endpoints',
            description: `Create RESTful API endpoints for actions: ${requirements.actions.join(', ')}. Implement business logic and validation.`,
            type: 'Backend',
            estimatedHours: 8,
            dependencies: [], // Would depend on database task
            acceptanceCriteria: [
                'All CRUD endpoints implemented',
                'Request validation added',
                'Error handling implemented',
                'API documentation generated'
            ],
            status: 'pending'
        };
    }

    private createFrontendTask(requirements: ParsedRequirements): Task {
        return {
            id: uuidv4(),
            title: 'Build Frontend Components',
            description: `Create React components for user interface. Implement forms, lists, and detail views for ${requirements.entities.join(', ')}.`,
            type: 'Frontend',
            estimatedHours: 10,
            dependencies: [], // Would depend on backend task
            acceptanceCriteria: [
                'All UI components created',
                'Form validation implemented',
                'Responsive design applied',
                'State management configured'
            ],
            status: 'pending'
        };
    }

    private createTestingTask(requirements: ParsedRequirements, tasks: Task[]): Task {
        return {
            id: uuidv4(),
            title: 'Create Automated Tests',
            description: 'Implement unit tests for backend logic, integration tests for API endpoints, and component tests for frontend.',
            type: 'Testing',
            estimatedHours: 6,
            dependencies: tasks.map(t => t.id),
            acceptanceCriteria: [
                'Unit test coverage > 80%',
                'All API endpoints tested',
                'Frontend components tested',
                'All tests passing'
            ],
            status: 'pending'
        };
    }

    private createLog(status: AgentLog['status'], action: string, metadata?: Record<string, any>): AgentLog {
        return {
            id: uuidv4(),
            timestamp: new Date(),
            agentType: 'planning',
            action,
            status,
            details: action,
            metadata
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

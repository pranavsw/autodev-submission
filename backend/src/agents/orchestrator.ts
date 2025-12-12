import { UserStory, WorkflowState, AgentLog } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { ParserAgent } from './parser';
import { PlanningAgent } from './planner';
import { CodeGeneratorAgent } from './codeGenerator';
import { TestingAgent } from './tester';

/**
 * Orchestrator Agent - Coordinates all agents and manages workflow
 */
export class OrchestratorAgent {
    private parserAgent: ParserAgent;
    private planningAgent: PlanningAgent;
    private codeGeneratorAgent: CodeGeneratorAgent;
    private testingAgent: TestingAgent;

    constructor() {
        this.parserAgent = new ParserAgent();
        this.planningAgent = new PlanningAgent();
        this.codeGeneratorAgent = new CodeGeneratorAgent();
        this.testingAgent = new TestingAgent();
    }

    /**
     * Process a user story through the complete workflow
     */
    async processUserStory(userStory: UserStory): Promise<WorkflowState> {
        const workflowId = uuidv4();
        const logs: AgentLog[] = [];

        // Initialize workflow state
        const workflow: WorkflowState = {
            workflowId,
            userStory,
            logs,
            currentPhase: 'parsing',
            createdAt: new Date(),
            updatedAt: new Date()
        };

        try {
            // Log workflow start
            logs.push(this.createLog('started', `Starting workflow for user story: ${userStory.title}`, { workflowId }));

            // Phase 1: Parse user story
            workflow.currentPhase = 'parsing';
            const { requirements, logs: parserLogs } = await this.parserAgent.parseUserStory(userStory);
            workflow.parsedRequirements = requirements;
            logs.push(...parserLogs);
            workflow.updatedAt = new Date();

            // Phase 2: Generate task breakdown
            workflow.currentPhase = 'planning';
            logs.push(this.createLog('in-progress', 'Transitioning to planning phase'));
            const { tasks, logs: plannerLogs } = await this.planningAgent.generateTasks(requirements);
            workflow.tasks = tasks;
            logs.push(...plannerLogs);
            workflow.updatedAt = new Date();

            // Phase 3: Generate code for each task
            workflow.currentPhase = 'code-generation';
            logs.push(this.createLog('in-progress', 'Transitioning to code generation phase'));
            workflow.generatedCode = [];

            for (const task of tasks) {
                const { code, logs: codeLogs } = await this.codeGeneratorAgent.generateCode(task, workflow.parsedRequirements);
                workflow.generatedCode.push(...code);
                logs.push(...codeLogs);
            }
            workflow.updatedAt = new Date();

            // Phase 4: Run tests
            workflow.currentPhase = 'testing';
            logs.push(this.createLog('in-progress', 'Transitioning to testing phase'));
            const { results, logs: testLogs } = await this.testingAgent.runTests(workflow.generatedCode);
            workflow.testResults = results;
            logs.push(...testLogs);
            workflow.updatedAt = new Date();

            // Complete workflow
            workflow.currentPhase = 'completed';
            logs.push(this.createLog('completed', 'Workflow completed successfully', {
                tasksGenerated: tasks.length,
                filesGenerated: workflow.generatedCode.length,
                testsRun: results.length,
                testsPassed: results.filter(r => r.status === 'passed').length
            }));

        } catch (error) {
            workflow.currentPhase = 'failed';
            logs.push(this.createLog('failed', `Workflow failed: ${error}`, { error: String(error) }));
        }

        workflow.updatedAt = new Date();
        return workflow;
    }

    private createLog(status: AgentLog['status'], action: string, metadata?: Record<string, any>): AgentLog {
        return {
            id: uuidv4(),
            timestamp: new Date(),
            agentType: 'orchestrator',
            action,
            status,
            details: action,
            metadata
        };
    }
}

import express, { Request, Response } from 'express';
import cors from 'cors';
import { UserStory, WorkflowState } from './types';
import { OrchestratorAgent } from './agents/orchestrator';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for workflows (in production, would use database)
const workflows = new Map<string, WorkflowState>();

// Initialize orchestrator
const orchestrator = new OrchestratorAgent();

/**
 * Health check endpoint
 */
app.get('/api/health', (req: Request, res: Response) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'AI Agentic Platform Backend'
    });
});

/**
 * Process a user story
 */
app.post('/api/process-story', async (req: Request, res: Response) => {
    try {
        const userStory: UserStory = req.body;

        // Validate input
        if (!userStory.title || !userStory.description) {
            return res.status(400).json({
                success: false,
                error: 'Title and description are required'
            });
        }

        // Ensure user story has required fields
        const completeUserStory: UserStory = {
            id: userStory.id || `US-${Date.now()}`,
            title: userStory.title,
            description: userStory.description,
            acceptanceCriteria: userStory.acceptanceCriteria || [],
            priority: userStory.priority || 'Medium',
            storyPoints: userStory.storyPoints
        };

        // Process the user story
        const workflow = await orchestrator.processUserStory(completeUserStory);

        // Store workflow
        workflows.set(workflow.workflowId, workflow);

        res.json({
            success: true,
            data: workflow
        });
    } catch (error) {
        console.error('Error processing user story:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process user story'
        });
    }
});

/**
 * Get workflow by ID
 */
app.get('/api/workflows/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const workflow = workflows.get(id);

    if (!workflow) {
        return res.status(404).json({
            success: false,
            error: 'Workflow not found'
        });
    }

    res.json({
        success: true,
        data: workflow
    });
});

/**
 * Get all workflows
 */
app.get('/api/workflows', (req: Request, res: Response) => {
    const allWorkflows = Array.from(workflows.values());

    res.json({
        success: true,
        data: allWorkflows,
        count: allWorkflows.length
    });
});

/**
 * Parse user story example endpoint
 */
app.post('/api/parse-ado-story', async (req: Request, res: Response) => {
    try {
        const { adoText } = req.body;

        if (!adoText) {
            return res.status(400).json({
                success: false,
                error: 'ADO text is required'
            });
        }

        // Simple parser for ADO-style user stories
        const lines = adoText.split('\n').filter((line: string) => line.trim());

        let title = '';
        let description = '';
        const acceptanceCriteria: string[] = [];
        let priority: UserStory['priority'] = 'Medium';

        let currentSection = 'title';

        for (const line of lines) {
            const trimmedLine = line.trim();

            if (trimmedLine.toLowerCase().startsWith('title:')) {
                title = trimmedLine.substring(6).trim();
                currentSection = 'description';
            } else if (trimmedLine.toLowerCase().startsWith('description:')) {
                description = trimmedLine.substring(12).trim();
                currentSection = 'description';
            } else if (trimmedLine.toLowerCase().startsWith('acceptance criteria:') ||
                trimmedLine.toLowerCase().startsWith('ac:')) {
                currentSection = 'ac';
            } else if (trimmedLine.toLowerCase().startsWith('priority:')) {
                const priorityValue = trimmedLine.substring(9).trim();
                if (['Low', 'Medium', 'High', 'Critical'].includes(priorityValue)) {
                    priority = priorityValue as UserStory['priority'];
                }
            } else if (trimmedLine.startsWith('-') || trimmedLine.startsWith('•')) {
                if (currentSection === 'ac') {
                    acceptanceCriteria.push(trimmedLine.substring(1).trim());
                } else if (currentSection === 'description') {
                    description += ' ' + trimmedLine.substring(1).trim();
                }
            } else {
                if (currentSection === 'description' && description) {
                    description += ' ' + trimmedLine;
                } else if (!title) {
                    title = trimmedLine;
                }
            }
        }

        const userStory: UserStory = {
            id: `US-${Date.now()}`,
            title: title || 'Untitled User Story',
            description: description || adoText,
            acceptanceCriteria,
            priority
        };

        res.json({
            success: true,
            data: userStory
        });
    } catch (error) {
        console.error('Error parsing ADO story:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to parse ADO story'
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 AI Agentic Platform Backend running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

export default app;

// Type definitions for the Agentic Platform

export interface UserStory {
    id: string;
    title: string;
    description: string;
    acceptanceCriteria: string[];
    priority: 'Low' | 'Medium' | 'High' | 'Critical';
    storyPoints?: number;
}

export interface EntityDefinition {
    name: string;
    fields: string[];
}

export interface ParsedRequirements {
    userStoryId: string;
    entities: EntityDefinition[];
    actions: string[];
    businessRules: string[];
    technicalRequirements: string[];
    acceptanceCriteria: string[];
}

export interface Task {
    id: string;
    title: string;
    description: string;
    type: 'Frontend' | 'Backend' | 'Database' | 'Testing' | 'Documentation';
    estimatedHours: number;
    dependencies: string[];
    acceptanceCriteria: string[];
    status: 'pending' | 'in-progress' | 'completed' | 'failed';
}

export interface GeneratedCode {
    taskId: string;
    type: 'frontend' | 'backend' | 'database';
    filename: string;
    code: string;
    language: string;
    description: string;
}

export interface TestResult {
    testId: string;
    name: string;
    status: 'passed' | 'failed' | 'skipped';
    duration: number;
    errorMessage?: string;
}

export interface AgentLog {
    id: string;
    timestamp: Date;
    agentType: 'orchestrator' | 'planning' | 'code-generation' | 'testing' | 'integration';
    action: string;
    status: 'started' | 'in-progress' | 'completed' | 'failed';
    details: string;
    metadata?: Record<string, any>;
}

export interface WorkflowState {
    workflowId: string;
    userStory: UserStory;
    parsedRequirements?: ParsedRequirements;
    tasks?: Task[];
    generatedCode?: GeneratedCode[];
    testResults?: TestResult[];
    logs: AgentLog[];
    currentPhase: 'parsing' | 'planning' | 'code-generation' | 'testing' | 'completed' | 'failed';
    createdAt: Date;
    updatedAt: Date;
}

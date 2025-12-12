import { UserStory, ParsedRequirements, AgentLog, EntityDefinition } from '../types';
import { v4 as uuidv4 } from 'uuid';

/**
 * Parser Agent - Simulates parsing ADO user stories into structured requirements
 */
export class ParserAgent {
    /**
     * Parse a user story and extract structured requirements
     */
    async parseUserStory(userStory: UserStory): Promise<{ requirements: ParsedRequirements; logs: AgentLog[] }> {
        const logs: AgentLog[] = [];

        // Log: Start parsing
        logs.push(this.createLog('started', 'Analyzing user story structure', { userStoryId: userStory.id }));

        // Simulate processing delay
        await this.delay(800);

        // Extract entities (nouns from title and description)
        const entities = this.extractEntities(userStory);
        logs.push(this.createLog('in-progress', `Identified ${entities.length} entities`, { entities }));

        await this.delay(500);

        // Extract actions (verbs from description)
        const actions = this.extractActions(userStory);
        logs.push(this.createLog('in-progress', `Identified ${actions.length} actions`, { actions }));

        await this.delay(500);

        // Extract business rules
        const businessRules = this.extractBusinessRules(userStory);
        logs.push(this.createLog('in-progress', `Extracted ${businessRules.length} business rules`, { businessRules }));

        await this.delay(500);

        // Extract technical requirements
        const technicalRequirements = this.extractTechnicalRequirements(userStory);
        logs.push(this.createLog('in-progress', `Identified ${technicalRequirements.length} technical requirements`, { technicalRequirements }));

        const requirements: ParsedRequirements = {
            userStoryId: userStory.id,
            entities,
            actions,
            businessRules,
            technicalRequirements,
            acceptanceCriteria: userStory.acceptanceCriteria
        };

        logs.push(this.createLog('completed', 'User story parsing completed successfully', { requirements }));

        return { requirements, logs };
    }

    private extractEntities(userStory: UserStory): EntityDefinition[] {
        // Simulated entity extraction - in production, would use NLP
        const text = `${userStory.title} ${userStory.description}`.toLowerCase();
        const commonEntities = ['user', 'product', 'order', 'customer', 'item', 'cart', 'payment', 'account', 'profile', 'dashboard', 'book', 'task'];

        return commonEntities
            .filter(entity => text.includes(entity))
            .map(entity => {
                // Determine fields based on entity name or context
                let fields: string[] = ['id', 'createdAt', 'updatedAt'];

                if (entity === 'user' || entity === 'customer' || entity === 'profile') {
                    fields.push('name', 'email', 'role');
                } else if (entity === 'product' || entity === 'item' || entity === 'book') {
                    fields.push('title', 'description', 'price', 'status');
                    if (entity === 'book') fields.push('author', 'isbn');
                } else if (entity === 'order' || entity === 'cart' || entity === 'payment') {
                    fields.push('userId', 'totalAmount', 'status', 'items');
                } else if (entity === 'task') {
                    fields.push('title', 'description', 'status', 'assignedTo');
                } else {
                    fields.push('name', 'description'); // Default fields
                }

                return {
                    name: entity.charAt(0).toUpperCase() + entity.slice(1),
                    fields
                };
            });
    }

    private extractActions(userStory: UserStory): string[] {
        // Simulated action extraction
        const text = `${userStory.title} ${userStory.description}`.toLowerCase();
        const commonActions = ['create', 'read', 'update', 'delete', 'view', 'edit', 'add', 'remove', 'search', 'filter', 'sort', 'validate', 'submit'];
        return commonActions.filter(action => text.includes(action));
    }

    private extractBusinessRules(userStory: UserStory): string[] {
        // Simulated business rule extraction
        const rules: string[] = [];

        if (userStory.description.toLowerCase().includes('must')) {
            rules.push('Mandatory validation required');
        }
        if (userStory.description.toLowerCase().includes('should')) {
            rules.push('Recommended behavior defined');
        }
        if (userStory.description.toLowerCase().includes('cannot') || userStory.description.toLowerCase().includes('must not')) {
            rules.push('Restriction constraint identified');
        }

        return rules.length > 0 ? rules : ['Standard CRUD operations apply'];
    }

    private extractTechnicalRequirements(userStory: UserStory): string[] {
        // Simulated technical requirement extraction
        const requirements: string[] = [];

        requirements.push('RESTful API endpoints required');
        requirements.push('Database schema and migrations needed');
        requirements.push('Frontend components required');

        if (userStory.description.toLowerCase().includes('auth') || userStory.description.toLowerCase().includes('login')) {
            requirements.push('Authentication and authorization required');
        }

        if (userStory.description.toLowerCase().includes('email') || userStory.description.toLowerCase().includes('notification')) {
            requirements.push('Email/notification service integration needed');
        }

        return requirements;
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

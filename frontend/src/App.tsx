import React, { useState } from 'react';
import { UserStory, WorkflowState } from './types';
import { UserStoryInput } from './components/UserStoryInput';
import { WorkflowDisplay } from './components/WorkflowDisplay';
import { AgentLogs } from './components/AgentLogs';
import './App.css';

function App() {
    const [workflow, setWorkflow] = useState<WorkflowState | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleUserStorySubmit = async (userStory: UserStory) => {
        setIsProcessing(true);
        setWorkflow(null);

        try {
            const response = await fetch('/api/process-story', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userStory)
            });

            const data = await response.json();

            if (data.success) {
                setWorkflow(data.data);
            } else {
                alert('Failed to process user story: ' + data.error);
            }
        } catch (error) {
            console.error('Error processing user story:', error);
            alert('Network error. Make sure the backend server is running on port 3001.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="container">
                    <div className="header-content">
                        <div className="logo">
                            <span className="logo-icon">🤖</span>
                            <div className="logo-text">
                                <h1>AI Agentic Platform</h1>
                                <p>Transform User Stories into Production Code</p>
                            </div>
                        </div>
                        <div className="header-badges">
                            <span className="badge badge-success">MVP Demo</span>
                            <span className="badge badge-info">v1.0.0</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="app-main">
                <div className="container">
                    <UserStoryInput onSubmit={handleUserStorySubmit} isProcessing={isProcessing} />

                    {isProcessing && (
                        <div className="processing-indicator card">
                            <div className="spinner"></div>
                            <div className="processing-text">
                                <h3>Processing User Story...</h3>
                                <p>Our AI agents are analyzing requirements, generating tasks, creating code, and running tests.</p>
                            </div>
                        </div>
                    )}

                    <WorkflowDisplay workflow={workflow} />

                    {workflow && workflow.logs && workflow.logs.length > 0 && (
                        <AgentLogs logs={workflow.logs} />
                    )}
                </div>
            </main>

            <footer className="app-footer">
                <div className="container">
                    <p>© 2025 AI Agentic Platform | Built with React, TypeScript, Node.js & Express</p>
                </div>
            </footer>
        </div>
    );
}

export default App;

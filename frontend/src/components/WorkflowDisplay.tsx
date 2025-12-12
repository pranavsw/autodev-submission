import React from 'react';
import { WorkflowState } from '../types';
import './WorkflowDisplay.css';

interface WorkflowDisplayProps {
    workflow: WorkflowState | null;
}

export const WorkflowDisplay: React.FC<WorkflowDisplayProps> = ({ workflow }) => {
    if (!workflow) {
        return (
            <div className="workflow-empty card">
                <div className="empty-state">
                    <div className="empty-icon">🤖</div>
                    <h3>No Workflow Running</h3>
                    <p>Submit a user story above to start the AI-driven workflow</p>
                </div>
            </div>
        );
    }

    const getPhaseStatus = (phase: string) => {
        const phases = ['parsing', 'planning', 'code-generation', 'testing', 'completed'];
        const currentIndex = phases.indexOf(workflow.currentPhase);
        const phaseIndex = phases.indexOf(phase);

        if (phaseIndex < currentIndex) return 'completed';
        if (phaseIndex === currentIndex) return 'active';
        return 'pending';
    };

    return (
        <div className="workflow-display">
            {/* Phase Progress */}
            <div className="card phase-progress">
                <h3>🔄 Workflow Progress</h3>
                <div className="phases">
                    {[
                        { id: 'parsing', icon: '📖', label: 'Parsing' },
                        { id: 'planning', icon: '🎯', label: 'Planning' },
                        { id: 'code-generation', icon: '⚡', label: 'Code Gen' },
                        { id: 'testing', icon: '🧪', label: 'Testing' },
                        { id: 'completed', icon: '✅', label: 'Complete' }
                    ].map((phase, index) => (
                        <React.Fragment key={phase.id}>
                            <div className={`phase-item ${getPhaseStatus(phase.id)}`}>
                                <div className="phase-icon">{phase.icon}</div>
                                <div className="phase-label">{phase.label}</div>
                            </div>
                            {index < 4 && <div className={`phase-connector ${getPhaseStatus(phase.id)}`} />}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Parsed Requirements */}
            {workflow.parsedRequirements && (
                <div className="card requirements-card animate-fade-in">
                    <h3>📋 Parsed Requirements</h3>
                    <div className="requirements-grid">
                        <div className="requirement-section">
                            <h4>Entities</h4>
                            <div className="tags">
                                {workflow.parsedRequirements.entities.map((entity, i) => (
                                    <span key={i} className="badge badge-info" title={entity.fields.join(', ')}>
                                        {entity.name}
                                        {entity.fields.length > 0 && <span className="entity-fields-count"> ({entity.fields.length})</span>}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="requirement-section">
                            <h4>Actions</h4>
                            <div className="tags">
                                {workflow.parsedRequirements.actions.map((action, i) => (
                                    <span key={i} className="badge badge-success">{action}</span>
                                ))}
                            </div>
                        </div>
                        <div className="requirement-section">
                            <h4>Business Rules</h4>
                            <ul>
                                {workflow.parsedRequirements.businessRules.map((rule, i) => (
                                    <li key={i}>{rule}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="requirement-section">
                            <h4>Technical Requirements</h4>
                            <ul>
                                {workflow.parsedRequirements.technicalRequirements.map((req, i) => (
                                    <li key={i}>{req}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {/* Task Breakdown */}
            {workflow.tasks && workflow.tasks.length > 0 && (
                <div className="card tasks-card animate-fade-in">
                    <h3>📝 Task Breakdown</h3>
                    <div className="tasks-grid">
                        {workflow.tasks.map((task) => (
                            <div key={task.id} className="task-item">
                                <div className="task-header">
                                    <span className={`task-type-badge badge badge-${task.type.toLowerCase()}`}>
                                        {task.type}
                                    </span>
                                    <span className="task-hours">{task.estimatedHours}h</span>
                                </div>
                                <h4>{task.title}</h4>
                                <p>{task.description}</p>
                                <div className="task-criteria">
                                    <strong>Acceptance Criteria:</strong>
                                    <ul>
                                        {task.acceptanceCriteria.map((criteria, i) => (
                                            <li key={i}>{criteria}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Generated Code */}
            {workflow.generatedCode && workflow.generatedCode.length > 0 && (
                <div className="card code-card animate-fade-in">
                    <h3>💻 Generated Code</h3>
                    <div className="code-files">
                        {workflow.generatedCode.map((code, index) => (
                            <details key={index} className="code-file" open={index === 0}>
                                <summary>
                                    <span className={`file-type-icon ${code.type}`}>
                                        {code.type === 'backend' ? '🔧' : code.type === 'frontend' ? '🎨' : '🗄️'}
                                    </span>
                                    <span className="filename">{code.filename}</span>
                                    <span className="language-badge">{code.language}</span>
                                </summary>
                                <div className="code-content">
                                    <div className="code-actions">
                                        <p className="code-description">{code.description}</p>
                                        {code.filename === 'index.html' && (
                                            <button
                                                className="btn btn-sm btn-success preview-btn"
                                                onClick={() => {
                                                    const newWindow = window.open('', '_blank');
                                                    if (newWindow) {
                                                        newWindow.document.write(code.code);
                                                        newWindow.document.close();
                                                    }
                                                }}
                                            >
                                                🚀 Launch Prototype
                                            </button>
                                        )}
                                    </div>
                                    <pre><code className={`language-${code.language}`}>{code.code}</code></pre>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            )}

            {/* Test Results */}
            {workflow.testResults && workflow.testResults.length > 0 && (
                <div className="card tests-card animate-fade-in">
                    <h3>🧪 Test Results</h3>
                    <div className="test-summary">
                        <div className="test-stat">
                            <span className="stat-value">{workflow.testResults.filter(t => t.status === 'passed').length}</span>
                            <span className="stat-label">Passed</span>
                        </div>
                        <div className="test-stat">
                            <span className="stat-value">{workflow.testResults.filter(t => t.status === 'failed').length}</span>
                            <span className="stat-label">Failed</span>
                        </div>
                        <div className="test-stat">
                            <span className="stat-value">
                                {((workflow.testResults.filter(t => t.status === 'passed').length / workflow.testResults.length) * 100).toFixed(0)}%
                            </span>
                            <span className="stat-label">Pass Rate</span>
                        </div>
                    </div>
                    <div className="test-list">
                        {workflow.testResults.map((test) => (
                            <div key={test.testId} className={`test-item ${test.status}`}>
                                <span className="test-status-icon">
                                    {test.status === 'passed' ? '✅' : test.status === 'failed' ? '❌' : '⏭️'}
                                </span>
                                <div className="test-details">
                                    <div className="test-name">{test.name}</div>
                                    {test.errorMessage && (
                                        <div className="test-error">{test.errorMessage}</div>
                                    )}
                                </div>
                                <span className="test-duration">{test.duration}ms</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

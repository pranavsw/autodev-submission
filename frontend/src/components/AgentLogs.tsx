import React from 'react';
import { AgentLog } from '../types';
import './AgentLogs.css';

interface AgentLogsProps {
    logs: AgentLog[];
}

export const AgentLogs: React.FC<AgentLogsProps> = ({ logs }) => {
    const getAgentIcon = (agentType: AgentLog['agentType']) => {
        const icons = {
            orchestrator: '🎭',
            planning: '🎯',
            'code-generation': '⚡',
            testing: '🧪',
            integration: '🔗'
        };
        return icons[agentType] || '🤖';
    };

    const getStatusColor = (status: AgentLog['status']) => {
        const colors = {
            started: 'info',
            'in-progress': 'warning',
            completed: 'success',
            failed: 'error'
        };
        return colors[status] || 'info';
    };

    if (logs.length === 0) {
        return (
            <div className="agent-logs card">
                <h3>📊 Agent Communication Logs</h3>
                <div className="logs-empty">
                    <p>No logs yet. Start a workflow to see agent communications.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="agent-logs card">
            <div className="logs-header">
                <h3>📊 Agent Communication Logs</h3>
                <span className="log-count">{logs.length} events</span>
            </div>

            <div className="logs-container">
                {logs.map((log) => (
                    <div key={log.id} className={`log-entry ${getStatusColor(log.status)}`}>
                        <div className="log-icon">{getAgentIcon(log.agentType)}</div>
                        <div className="log-content">
                            <div className="log-header-row">
                                <span className="log-agent">{log.agentType}</span>
                                <span className={`log-status badge badge-${getStatusColor(log.status)}`}>
                                    {log.status}
                                </span>
                            </div>
                            <div className="log-action">{log.action}</div>
                            <div className="log-timestamp">
                                {new Date(log.timestamp).toLocaleTimeString()}
                            </div>
                            {log.metadata && Object.keys(log.metadata).length > 0 && (
                                <details className="log-metadata">
                                    <summary>View metadata</summary>
                                    <pre>{JSON.stringify(log.metadata, null, 2)}</pre>
                                </details>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

import React, { useState } from 'react';
import { UserStory } from '../types';
import './UserStoryInput.css';

interface UserStoryInputProps {
    onSubmit: (userStory: UserStory) => void;
    isProcessing: boolean;
}

export const UserStoryInput: React.FC<UserStoryInputProps> = ({ onSubmit, isProcessing }) => {
    const [inputMode, setInputMode] = useState<'paste' | 'form'>('paste');
    const [adoText, setAdoText] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        acceptanceCriteria: '',
        priority: 'Medium' as UserStory['priority']
    });

    const handlePasteSubmit = async () => {
        if (!adoText.trim()) {
            alert('Please paste your user story text');
            return;
        }

        try {
            const response = await fetch('/api/parse-ado-story', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ adoText })
            });

            const data = await response.json();
            if (data.success) {
                onSubmit(data.data);
                setAdoText('');
            } else {
                alert('Failed to parse user story');
            }
        } catch (error) {
            alert('Network error');
        }
    };

    const handleFormSubmit = () => {
        if (!formData.title || !formData.description) {
            alert('Title and description are required');
            return;
        }

        const userStory: UserStory = {
            id: `US-${Date.now()}`,
            title: formData.title,
            description: formData.description,
            acceptanceCriteria: formData.acceptanceCriteria
                .split('\n')
                .filter(line => line.trim())
                .map(line => line.trim()),
            priority: formData.priority
        };

        onSubmit(userStory);
        setFormData({
            title: '',
            description: '',
            acceptanceCriteria: '',
            priority: 'Medium'
        });
    };

    const loadExample = () => {
        const exampleStory = `Title: User Management Dashboard

Description: As a system administrator, I want to manage user accounts through a dashboard so that I can create, view, update, and delete users efficiently.

The dashboard should display a list of all users with their basic information (name, email, created date). I should be able to search and filter users, add new users through a form, edit existing user details, and remove users when necessary.

Acceptance Criteria:
- Display paginated list of users with name, email, and creation date
- Implement search functionality by name or email
- Provide "Add User" button that opens a form modal
- Form should validate email format and required fields
- Allow editing user details inline or through modal
- Confirm before deleting a user
- Show success/error messages for all operations
- Ensure responsive design for mobile and desktop

Priority: High`;

        setAdoText(exampleStory);
        setInputMode('paste');
    };

    return (
        <div className="user-story-input card">
            <div className="input-header">
                <h2>📝 Input User Story</h2>
                <div className="mode-toggle">
                    <button
                        className={`btn ${inputMode === 'paste' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setInputMode('paste')}
                    >
                        Paste ADO Story
                    </button>
                    <button
                        className={`btn ${inputMode === 'form' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setInputMode('form')}
                    >
                        Manual Form
                    </button>
                </div>
            </div>

            {inputMode === 'paste' ? (
                <div className="paste-mode">
                    <textarea
                        className="ado-textarea"
                        placeholder="Paste your Azure DevOps user story here...

Example format:
Title: Feature name
Description: As a user, I want to...
Acceptance Criteria:
- Criterion 1
- Criterion 2
Priority: High"
                        value={adoText}
                        onChange={(e) => setAdoText(e.target.value)}
                        rows={12}
                    />
                    <div className="button-group">
                        <button
                            className="btn btn-secondary"
                            onClick={loadExample}
                        >
                            Load Example
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handlePasteSubmit}
                            disabled={isProcessing || !adoText.trim()}
                        >
                            {isProcessing ? (
                                <>
                                    <span className="spinner-small"></span>
                                    Processing...
                                </>
                            ) : (
                                'Process Story'
                            )}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="form-mode">
                    <div className="form-group">
                        <label>Title *</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g., User Management Dashboard"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Description *</label>
                        <textarea
                            className="form-textarea"
                            placeholder="As a [user type], I want to [action] so that [benefit]..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={6}
                        />
                    </div>

                    <div className="form-group">
                        <label>Acceptance Criteria (one per line)</label>
                        <textarea
                            className="form-textarea"
                            placeholder="- Criterion 1&#10;- Criterion 2&#10;- Criterion 3"
                            value={formData.acceptanceCriteria}
                            onChange={(e) => setFormData({ ...formData, acceptanceCriteria: e.target.value })}
                            rows={5}
                        />
                    </div>

                    <div className="form-group">
                        <label>Priority</label>
                        <select
                            className="form-select"
                            value={formData.priority}
                            onChange={(e) => setFormData({ ...formData, priority: e.target.value as UserStory['priority'] })}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleFormSubmit}
                        disabled={isProcessing || !formData.title || !formData.description}
                    >
                        {isProcessing ? (
                            <>
                                <span className="spinner-small"></span>
                                Processing...
                            </>
                        ) : (
                            'Process Story'
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

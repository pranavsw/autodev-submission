# 🤖 AI-Driven Collaborative Agentic Platform - MVP

A minimal, production-ready website demonstrating the core value of an AI-driven platform that transforms Azure DevOps user stories into full-stack code with automated testing.

![Platform Demo](https://img.shields.io/badge/Status-MVP%20Demo-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

### Core Capabilities
- **📝 User Story Input**: Paste ADO user stories or use manual form input
- **🔍 Requirements Parsing**: Automatic extraction of entities, actions, and business rules
- **🎯 Task Breakdown**: AI-generated modular task decomposition with dependencies
- **⚡ Code Generation**: Simulated full-stack code generation (Frontend + Backend + Database)
- **🧪 Automated Testing**: Auto-generated unit test stubs with execution results
- **📊 Agent Logs**: Transparent real-time agent communication dashboard
- **✨ Modern UI**: Premium dark theme with smooth animations

### Agent Architecture
- **Orchestrator Agent**: Coordinates workflow and manages agent communication
- **Parser Agent**: Analyzes user stories and extracts structured requirements
- **Planning Agent**: Generates task breakdown with acceptance criteria
- **Code Generator Agent**: Creates full-stack code stubs (React, Node.js, SQL)
- **Testing Agent**: Generates and executes automated tests

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (LTS recommended)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd ai-agentic-platform
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

You'll need **two terminal windows**:

#### Terminal 1: Start Backend Server
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:3001`

#### Terminal 2: Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

### Access the Application
Open your browser and navigate to:
```
http://localhost:5173
```

## 📖 Usage Guide

### 1. Input a User Story

**Option A: Paste ADO Story**
- Click "Paste ADO Story" tab
- Click "Load Example" to see a sample user story
- Or paste your own Azure DevOps user story text
- Click "Process Story"

**Option B: Manual Form**
- Click "Manual Form" tab
- Fill in Title, Description, Acceptance Criteria, and Priority
- Click "Process Story"

### 2. Watch the Workflow

The platform will automatically:
1. **Parse** the user story (extract entities, actions, rules)
2. **Plan** task breakdown (generate modular tasks)
3. **Generate** code stubs (frontend, backend, database)
4. **Test** the generated code (run automated tests)

### 3. Review Results

- **Phase Progress**: Visual workflow status indicator
- **Parsed Requirements**: Extracted entities, actions, and technical requirements
- **Task Breakdown**: Modular tasks with estimates and acceptance criteria
- **Generated Code**: View simulated code for database, backend, and frontend
- **Test Results**: See automated test execution with pass/fail status
- **Agent Logs**: Transparent communication between agents

## 🏗️ Project Structure

```
ai-agentic-platform/
├── backend/
│   ├── src/
│   │   ├── agents/
│   │   │   ├── orchestrator.ts    # Workflow coordinator
│   │   │   ├── parser.ts          # User story parser
│   │   │   ├── planner.ts         # Task breakdown generator
│   │   │   ├── codeGenerator.ts   # Code generation agent
│   │   │   └── tester.ts          # Testing agent
│   │   ├── server.ts              # Express API server
│   │   └── types.ts               # TypeScript definitions
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserStoryInput.tsx     # Input component
│   │   │   ├── WorkflowDisplay.tsx    # Results display
│   │   │   └── AgentLogs.tsx          # Logs viewer
│   │   ├── App.tsx                # Main application
│   │   ├── types.ts               # TypeScript definitions
│   │   └── index.css              # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Modern styling with custom design system

### Backend
- **Node.js 20** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **tsx** - TypeScript execution

### Development Tools
- **ESM Modules** - Modern JavaScript modules
- **Hot Module Replacement** - Fast development iteration

## 📡 API Endpoints

### `POST /api/process-story`
Process a complete user story through the workflow
- **Request**: `{ title, description, acceptanceCriteria, priority }`
- **Response**: Complete workflow state with all results

### `POST /api/parse-ado-story`
Parse ADO-formatted text into structured user story
- **Request**: `{ adoText }`
- **Response**: Parsed user story object

### `GET /api/workflows/:id`
Retrieve a specific workflow by ID
- **Response**: Workflow state

### `GET /api/workflows`
Get all workflows
- **Response**: Array of workflow states

### `GET /api/health`
Health check endpoint
- **Response**: `{ status: 'healthy', timestamp, service }`

## 🎨 Design Features

- **Modern Dark Theme**: Premium color palette with gradients
- **Smooth Animations**: Fade-ins, pulses, and transitions
- **Responsive Design**: Mobile and desktop optimized
- **Glassmorphism**: Modern UI effects
- **Color-Coded Status**: Visual feedback for different states
- **Syntax Highlighting**: Code display with proper formatting

## 🔮 Future Enhancements (Phase 2)

- **Real LLM Integration**: Connect to OpenAI GPT-4 or Claude
- **Azure DevOps API**: Direct integration with ADO
- **Database Persistence**: PostgreSQL for workflow storage
- **Message Queue**: RabbitMQ for agent communication
- **Security Agent**: Vulnerability scanning
- **Deployment Agent**: CI/CD pipeline generation
- **Performance Agent**: Code optimization suggestions
- **Multi-Framework Support**: Vue, Angular, Django, etc.

## 🐛 Troubleshooting

### Backend won't start
- Ensure port 3001 is not in use
- Check Node.js version: `node --version` (should be 20+)
- Delete `node_modules` and run `npm install` again

### Frontend won't start
- Ensure port 5173 is not in use
- Check that backend is running first
- Clear browser cache and reload

### API calls failing
- Verify backend is running on port 3001
- Check browser console for CORS errors
- Ensure both servers are running simultaneously

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

This is an MVP demonstration project. For production use, consider:
- Adding proper error handling and validation
- Implementing database persistence
- Integrating real LLM APIs
- Adding authentication and authorization
- Implementing comprehensive testing
- Setting up CI/CD pipelines

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments for implementation details
3. Ensure all dependencies are properly installed

---

**Built with ❤️ using React, TypeScript, Node.js, and Express**

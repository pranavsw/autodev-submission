import { GeneratedCode, TestResult, AgentLog } from '../types';
import { v4 as uuidv4 } from 'uuid';

/**
 * Testing Agent - Simulates running automated tests on generated code
 */
export class TestingAgent {
    /**
     * Execute tests for generated code
     */
    async runTests(generatedCode: GeneratedCode[]): Promise<{ results: TestResult[]; logs: AgentLog[] }> {
        const logs: AgentLog[] = [];
        const results: TestResult[] = [];

        logs.push(this.createLog('started', `Starting test execution for ${generatedCode.length} code files`));
        await this.delay(600);

        for (const code of generatedCode) {
            logs.push(this.createLog('in-progress', `Running tests for ${code.filename}`, { filename: code.filename }));
            await this.delay(400);

            const testResults = await this.generateTestResults(code);
            results.push(...testResults);

            const passed = testResults.filter(t => t.status === 'passed').length;
            const failed = testResults.filter(t => t.status === 'failed').length;

            logs.push(this.createLog('in-progress', `Tests completed for ${code.filename}: ${passed} passed, ${failed} failed`));
        }

        const totalPassed = results.filter(r => r.status === 'passed').length;
        const totalFailed = results.filter(r => r.status === 'failed').length;
        const passRate = ((totalPassed / results.length) * 100).toFixed(1);

        logs.push(this.createLog('completed', `All tests completed: ${totalPassed}/${results.length} passed (${passRate}%)`, {
            totalTests: results.length,
            passed: totalPassed,
            failed: totalFailed,
            passRate
        }));

        return { results, logs };
    }

    private async generateTestResults(code: GeneratedCode): Promise<TestResult[]> {
        const results: TestResult[] = [];

        // Simulate different test scenarios based on code type
        if (code.type === 'backend') {
            results.push(
                this.createTestResult('should create user with valid data', 'passed', 45),
                this.createTestResult('should return 400 for invalid email', 'passed', 32),
                this.createTestResult('should return 404 for non-existent user', 'passed', 28),
                this.createTestResult('should update user successfully', 'passed', 51),
                this.createTestResult('should delete user successfully', 'passed', 38),
                this.createTestResult('should handle database errors gracefully', 'passed', 42)
            );
        } else if (code.type === 'frontend') {
            results.push(
                this.createTestResult('should render component without crashing', 'passed', 125),
                this.createTestResult('should display loading state', 'passed', 89),
                this.createTestResult('should fetch and display users', 'passed', 156),
                this.createTestResult('should handle delete action', 'passed', 134),
                this.createTestResult('should display error message on failure', 'passed', 98)
            );
        } else if (code.type === 'database') {
            results.push(
                this.createTestResult('should create tables successfully', 'passed', 67),
                this.createTestResult('should enforce foreign key constraints', 'passed', 54),
                this.createTestResult('should create indexes', 'passed', 43),
                this.createTestResult('should handle duplicate entries', 'passed', 61)
            );
        }

        // Randomly add one potential failure for realism (10% chance)
        if (Math.random() < 0.1 && results.length > 0) {
            const failedTest = this.createTestResult(
                'should handle edge case scenario',
                'failed',
                78,
                'Expected response status 200 but received 500'
            );
            results.push(failedTest);
        }

        return results;
    }

    private createTestResult(
        name: string,
        status: TestResult['status'],
        duration: number,
        errorMessage?: string
    ): TestResult {
        return {
            testId: uuidv4(),
            name,
            status,
            duration,
            errorMessage
        };
    }

    private createLog(status: AgentLog['status'], action: string, metadata?: Record<string, any>): AgentLog {
        return {
            id: uuidv4(),
            timestamp: new Date(),
            agentType: 'testing',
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

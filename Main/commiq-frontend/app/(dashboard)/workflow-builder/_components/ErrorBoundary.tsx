/**
 * WhatsApp Workflow Builder - Error Boundary
 * ===========================================
 * React Error Boundary for catching component errors.
 */

'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

// ============================================================================
// Props Interface
// ============================================================================

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

// ============================================================================
// Error Boundary Component
// ============================================================================

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
        };
    }

    static getDerivedStateFromError(error: Error): Partial<State> {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        this.setState({ errorInfo });

        // Log error to console in development
        if (process.env.NODE_ENV === 'development') {
            console.error('Error caught by boundary:', error);
            console.error('Component stack:', errorInfo.componentStack);
        }

        // TODO: Send to error tracking service (Sentry, etc.)
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
        });
    };

    render() {
        if (this.state.hasError) {
            // Custom fallback provided
            if (this.props.fallback) {
                return this.props.fallback;
            }

            // Default error UI
            return (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] p-8 bg-background">
                    <div className="flex flex-col items-center max-w-md text-center space-y-6">
                        {/* Icon */}
                        <div className="p-4 rounded-full bg-destructive/10">
                            <AlertTriangle className="w-12 h-12 text-destructive" />
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <h2 className="text-2xl font-semibold text-foreground">
                                Something went wrong
                            </h2>
                            <p className="text-muted-foreground">
                                An error occurred while rendering the workflow builder.
                                Please try refreshing the page.
                            </p>
                        </div>

                        {/* Error Details (Development Only) */}
                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <div className="w-full p-4 rounded-lg bg-muted/50 text-left">
                                <p className="text-sm font-mono text-destructive break-all">
                                    {this.state.error.message}
                                </p>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3">
                            <Button onClick={this.handleReset} variant="default">
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Try Again
                            </Button>
                            <Button
                                onClick={() => window.location.reload()}
                                variant="outline"
                            >
                                Reload Page
                            </Button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

// ============================================================================
// Functional Wrapper for Async Errors
// ============================================================================

interface AsyncErrorBoundaryProps {
    children: ReactNode;
}

export function AsyncErrorBoundary({ children }: AsyncErrorBoundaryProps) {
    return <ErrorBoundary>{children}</ErrorBoundary>;
}

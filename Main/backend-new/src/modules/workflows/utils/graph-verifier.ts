/**
 * Graph Verification Utility - Enhanced
 * ======================================
 * Configurable graph validation with business-friendly options
 */

import type { GraphVerificationResult, GraphError, GraphWarning } from '../types/workflow.types.js';

interface GraphVerificationOptions {
    allowCircularReferences?: boolean; // Allow menu loops, re-prompt flows
    warnOnOrphanedNodes?: boolean;     // Warn about isolated nodes
    requireStartNode?: boolean;        // Require at least one start node
}

export class GraphVerifier {
    /**
     * Verify workflow graph integrity with configurable rules
     */
    static verify(
        nodes: any[],
        actions: any[],
        options: GraphVerificationOptions = {}
    ): GraphVerificationResult {
        const {
            allowCircularReferences = true,  // Default: allow circular flows (menu patterns)
            warnOnOrphanedNodes = true,
            requireStartNode = true,
        } = options;

        const errors: GraphError[] = [];
        const warnings: GraphWarning[] = [];

        // Build adjacency map
        const nodeMap = new Map(nodes.map(n => [n.id, n]));
        const outgoingMap = new Map<string, any[]>();
        const incomingMap = new Map<string, any[]>();

        actions.forEach(action => {
            // Outgoing from source
            if (!outgoingMap.has(action.fromMessageId)) {
                outgoingMap.set(action.fromMessageId, []);
            }
            outgoingMap.get(action.fromMessageId)!.push(action);

            // Incoming to target
            if (action.toMessageId) {
                if (!incomingMap.has(action.toMessageId)) {
                    incomingMap.set(action.toMessageId, []);
                }
                incomingMap.get(action.toMessageId)!.push(action);
            }
        });

        // 1. Start node detection
        const startNodes = nodes.filter(node => !incomingMap.has(node.id));

        if (requireStartNode && startNodes.length === 0) {
            errors.push({
                type: 'MISSING_START_NODE',
                message: 'Workflow must have at least one start node (node with no incoming connections)'
            });
        }

        if (startNodes.length > 1) {
            warnings.push({
                type: 'MULTIPLE_START_NODES',
                message: `Found ${startNodes.length} start nodes. Workflow will use trigger-defined start node.`,
                nodeId: startNodes.map(n => n.id).join(', ')
            });
        }

        // 2. Orphaned nodes detection
        if (warnOnOrphanedNodes) {
            nodes.forEach(node => {
                const hasOutgoing = outgoingMap.has(node.id);
                const hasIncoming = incomingMap.has(node.id);

                if (!hasOutgoing && !hasIncoming) {
                    warnings.push({
                        type: 'ORPHANED_NODE',
                        message: `Node ${node.id} has no connections (isolated)`,
                        nodeId: node.id
                    });
                }
            });
        }

        // 3. Disconnected actions
        actions.forEach(action => {
            if (action.toMessageId && !nodeMap.has(action.toMessageId)) {
                errors.push({
                    type: 'DISCONNECTED_ACTION',
                    message: `Action ${action.id} points to non-existent node ${action.toMessageId}`,
                    actionId: action.id
                });
            }
        });

        // 4. Circular reference detection (optional)
        if (!allowCircularReferences) {
            const detectCycles = (nodeId: string, visited: Set<string>, stack: Set<string>): boolean => {
                if (stack.has(nodeId)) return true;
                if (visited.has(nodeId)) return false;

                visited.add(nodeId);
                stack.add(nodeId);

                const outgoing = outgoingMap.get(nodeId) || [];
                for (const action of outgoing) {
                    if (action.toMessageId && detectCycles(action.toMessageId, visited, stack)) {
                        return true;
                    }
                }

                stack.delete(nodeId);
                return false;
            };

            const visited = new Set<string>();
            const stack = new Set<string>();

            for (const node of nodes) {
                if (!visited.has(node.id)) {
                    if (detectCycles(node.id, visited, stack)) {
                        errors.push({
                            type: 'CIRCULAR_REFERENCE',
                            message: 'Workflow contains circular reference',
                            nodeId: node.id
                        });
                        break;
                    }
                }
            }
        } else {
            // Just warn about circular flows for awareness
            const hasCircular = this.hasCircularFlow(nodes, actions);
            if (hasCircular) {
                warnings.push({
                    type: 'CIRCULAR_FLOW_DETECTED',
                    message: 'Workflow contains circular flow (this is allowed for menu/re-prompt patterns)'
                });
            }
        }

        // 5. Dead-end nodes
        nodes.forEach(node => {
            const outgoing = outgoingMap.get(node.id) || [];
            const hasIncoming = incomingMap.has(node.id);

            if (outgoing.length === 0 && hasIncoming) {
                warnings.push({
                    type: 'DEAD_END_NODE',
                    message: `Node ${node.id} is a dead end (no outgoing actions)`,
                    nodeId: node.id
                });
            }
        });

        return {
            isValid: errors.length === 0,
            errors,
            warnings
        };
    }

    /**
     * Check if workflow has circular flow
     */
    private static hasCircularFlow(nodes: any[], actions: any[]): boolean {
        const outgoingMap = new Map<string, any[]>();

        actions.forEach(action => {
            if (!outgoingMap.has(action.fromMessageId)) {
                outgoingMap.set(action.fromMessageId, []);
            }
            outgoingMap.get(action.fromMessageId)!.push(action);
        });

        const visited = new Set<string>();
        const stack = new Set<string>();

        const detectCycles = (nodeId: string): boolean => {
            if (stack.has(nodeId)) return true;
            if (visited.has(nodeId)) return false;

            visited.add(nodeId);
            stack.add(nodeId);

            const outgoing = outgoingMap.get(nodeId) || [];
            for (const action of outgoing) {
                if (action.toMessageId && detectCycles(action.toMessageId)) {
                    return true;
                }
            }

            stack.delete(nodeId);
            return false;
        };

        for (const node of nodes) {
            if (!visited.has(node.id)) {
                if (detectCycles(node.id)) {
                    return true;
                }
            }
        }

        return false;
    }
}

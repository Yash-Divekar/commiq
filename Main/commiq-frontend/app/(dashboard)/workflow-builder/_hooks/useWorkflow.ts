/**
 * useWorkflow Hook (Re-export Wrapper)
 * =====================================
 * Backward compatibility - re-exports from modular useWorkflow/ directory
 */

'use client';

export { useWorkflow, type FlowNode, type FlowEdge } from './useWorkflow/useWorkflow';
export { toFlowNode, toFlowNodes } from './useWorkflow/useFlowNodes';
export { toFlowEdge, toFlowEdges } from './useWorkflow/useFlowEdges';

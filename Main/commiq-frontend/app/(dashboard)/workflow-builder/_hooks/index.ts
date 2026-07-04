/**
 * WhatsApp Workflow Builder - Hooks Index
 * ========================================
 * Export all workflow builder hooks.
 */

// Main workflow hook
export { useWorkflow, type FlowNode, type FlowEdge } from './useWorkflow';

// Modular validation (replaces old useNodeValidation)
export { useNodeValidation } from './useValidation';

// Modular save workflow
export { useSaveWorkflow } from './useSaveWorkflow';

// Flow converters and handlers
export { toFlowNode, toFlowNodes, toFlowEdge, toFlowEdges, useFlowHandlers } from './useWorkflow';

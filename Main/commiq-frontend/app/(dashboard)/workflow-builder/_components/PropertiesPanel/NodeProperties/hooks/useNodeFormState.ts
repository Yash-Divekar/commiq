/**
 * Node Form State Hook
 * ====================
 * Manages local form state for node properties
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { WorkflowNode, HeaderType, InteractiveSubtype } from '../../../../_lib/types';
import { useNodeStore } from '../../../../_store/nodeStore';

export function useNodeFormState(node: WorkflowNode) {
    const { updateNode } = useNodeStore();

    // Local state
    const [bodyData, setBodyData] = useState(node.body_data || '');
    const [headerData, setHeaderData] = useState(node.header_data || '');
    const [footerData, setFooterData] = useState(node.footer_data || '');
    const [headerType, setHeaderType] = useState<HeaderType>(node.header_type || 'none');
    const [subtype, setSubtype] = useState<InteractiveSubtype>(node.subtype || 'reply');
    const [enablePreview, setEnablePreview] = useState(node.extra_meta?.preview ?? true);

    // Sync local state when node changes
    useEffect(() => {
        setBodyData(node.body_data || '');
        setHeaderData(node.header_data || '');
        setFooterData(node.footer_data || '');
        setHeaderType(node.header_type || 'none');
        setSubtype(node.subtype || 'reply');
        setEnablePreview(node.extra_meta?.preview ?? true);
    }, [node.id, node.body_data, node.header_data, node.footer_data, node.header_type, node.subtype, node.extra_meta?.preview]);

    // Handlers
    const handleBodyBlur = useCallback(() => {
        updateNode(node.id, { body_data: bodyData });
    }, [node.id, bodyData, updateNode]);

    const handleHeaderDataBlur = useCallback(() => {
        updateNode(node.id, { header_data: headerData });
    }, [node.id, headerData, updateNode]);

    const handleFooterBlur = useCallback(() => {
        updateNode(node.id, { footer_data: footerData });
    }, [node.id, footerData, updateNode]);

    const handleHeaderTypeChange = useCallback((type: HeaderType) => {
        setHeaderType(type);
        updateNode(node.id, { header_type: type, header_data: '' });
        setHeaderData('');
    }, [node.id, updateNode]);

    const handleSubtypeChange = useCallback((newSubtype: InteractiveSubtype) => {
        setSubtype(newSubtype);
        updateNode(node.id, { subtype: newSubtype });
    }, [node.id, updateNode]);

    const handlePreviewChange = useCallback((enabled: boolean) => {
        setEnablePreview(enabled);
        updateNode(node.id, {
            extra_meta: { ...node.extra_meta, preview: enabled },
        });
    }, [node.id, node.extra_meta, updateNode]);

    const handleNodeUpdate = useCallback((updates: Partial<WorkflowNode>) => {
        updateNode(node.id, updates);
    }, [node.id, updateNode]);

    // Max actions based on subtype
    const maxActions = useMemo(() => {
        if (node.type !== 'interactive') return 0;
        switch (subtype) {
            case 'reply': return 3;
            case 'list': return 10;
            case 'cta': return 2;
            default: return 3;
        }
    }, [node.type, subtype]);

    return {
        // State
        bodyData,
        headerData,
        footerData,
        headerType,
        subtype,
        enablePreview,
        maxActions,

        // Setters
        setBodyData,
        setHeaderData,
        setFooterData,

        // Handlers
        handleBodyBlur,
        handleHeaderDataBlur,
        handleFooterBlur,
        handleHeaderTypeChange,
        handleSubtypeChange,
        handlePreviewChange,
        handleNodeUpdate,
    };
}

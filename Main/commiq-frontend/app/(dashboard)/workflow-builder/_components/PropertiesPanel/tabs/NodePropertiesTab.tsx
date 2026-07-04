/**
 * WhatsApp Workflow Builder - Node Properties Tab
 * ================================================
 * Properties tab content with modular sections.
 */

'use client';

import { memo, useState, useCallback, useEffect } from 'react';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { HeaderSection, BodySection, FooterSection } from '../shared';
import { useNodeStore } from '../../../_store/nodeStore';
import { TypeSelector } from './TypeSelector';
import { LocationFields } from './LocationFields';
import { ContactFields } from './ContactFields';
import type { WorkflowNode, InteractiveSubtype, HeaderType, ValidationDetail } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

interface NodePropertiesTabProps {
    node: WorkflowNode;
    validationErrors: ValidationDetail[];
}

// ============================================================================
// Component
// ============================================================================

function NodePropertiesTabComponent({ node, validationErrors }: NodePropertiesTabProps) {
    const { updateNode } = useNodeStore();

    // Local state for form fields
    const [bodyData, setBodyData] = useState(node.body_data || '');
    const [footerData, setFooterData] = useState(node.footer_data || '');
    const [headerData, setHeaderData] = useState(node.header_data || '');
    const [headerType, setHeaderType] = useState<HeaderType | 'none'>(node.header_type || 'none');
    const [subtype, setSubtype] = useState<InteractiveSubtype>(node.subtype || 'reply');
    const [enablePreview, setEnablePreview] = useState(node.extra_meta?.preview === true);
    const [mediaMode, setMediaMode] = useState<'link' | 'upload'>('link');
    const [fileName, setFileName] = useState(node.extra_meta?.filename || '');

    // Sync local state when node changes
    useEffect(() => {
        setBodyData(node.body_data || '');
        setFooterData(node.footer_data || '');
        setHeaderData(node.header_data || '');
        setHeaderType(node.header_type || 'none');
        setSubtype(node.subtype || 'reply');
        setEnablePreview(node.extra_meta?.preview === true);
        setFileName(node.extra_meta?.filename || '');
    }, [node.id]);

    // Update handlers
    const handleBodyBlur = useCallback(() => {
        updateNode(node.id, { body_data: bodyData });
    }, [node.id, bodyData, updateNode]);

    const handleFooterBlur = useCallback(() => {
        updateNode(node.id, { footer_data: footerData });
    }, [node.id, footerData, updateNode]);

    const handleHeaderDataBlur = useCallback(() => {
        updateNode(node.id, { header_data: headerData });
    }, [node.id, headerData, updateNode]);

    const handleHeaderTypeChange = useCallback((value: string) => {
        const newValue = value === 'none' ? undefined : value as HeaderType;
        setHeaderType(value as HeaderType | 'none');
        updateNode(node.id, { header_type: newValue });
    }, [node.id, updateNode]);

    const handleSubtypeChange = useCallback((value: string) => {
        setSubtype(value as InteractiveSubtype);
        updateNode(node.id, { subtype: value as InteractiveSubtype });
    }, [node.id, updateNode]);

    const handlePreviewChange = useCallback((checked: boolean) => {
        setEnablePreview(checked);
        updateNode(node.id, { extra_meta: { ...node.extra_meta, preview: checked } });
    }, [node.id, node.extra_meta, updateNode]);

    const handleFileNameBlur = useCallback(() => {
        updateNode(node.id, { extra_meta: { ...node.extra_meta, filename: fileName } });
    }, [node.id, node.extra_meta, fileName, updateNode]);

    // Determine what to show based on node type
    const isInteractive = node.type === 'interactive';
    const isLocation = node.type === 'location';
    const isContact = node.type === 'contact';
    const showBodyFooter = !isLocation && !isContact;

    return (
        <ScrollArea className="flex-1">
            <div className="p-4 py-1 space-y-2">
                {/* Type & Subtype Row */}
                <TypeSelector
                    type={node.type}
                    subtype={subtype}
                    isInteractive={isInteractive}
                    onSubtypeChange={handleSubtypeChange}
                />

                <Separator />

                {/* Location-specific fields */}
                {isLocation && <LocationFields node={node} />}

                {/* Contact-specific fields */}
                {isContact && <ContactFields node={node} />}

                {/* Header/Body/Footer sections */}
                {showBodyFooter && (
                    <>
                        <HeaderSection
                            nodeType={node.type}
                            headerType={headerType}
                            headerData={headerData}
                            enablePreview={enablePreview}
                            mediaMode={mediaMode}
                            fileName={fileName}
                            onHeaderTypeChange={handleHeaderTypeChange}
                            onHeaderDataChange={setHeaderData}
                            onHeaderDataBlur={handleHeaderDataBlur}
                            onPreviewChange={handlePreviewChange}
                            onMediaModeChange={setMediaMode}
                            onFileNameChange={setFileName}
                            onFileNameBlur={handleFileNameBlur}
                        />

                        <Separator />

                        <BodySection
                            value={bodyData}
                            onChange={setBodyData}
                            onBlur={handleBodyBlur}
                            showVariables={true}
                        />

                        <Separator />

                        <FooterSection
                            value={footerData}
                            onChange={setFooterData}
                            onBlur={handleFooterBlur}
                        />
                    </>
                )}
            </div>
        </ScrollArea>
    );
}

export const NodePropertiesTab = memo(NodePropertiesTabComponent);

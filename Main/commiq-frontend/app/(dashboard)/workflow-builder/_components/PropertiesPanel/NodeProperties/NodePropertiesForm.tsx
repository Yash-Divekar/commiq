/**
 * Node Properties Form (Modular)
 * ==============================
 * Refactored form using section components and custom hooks
 */

'use client';

import { useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

import { useNodeFormState } from './hooks';
import { useActionsForNode, useActionStore } from '../../../_store/actionStore';
import {
    MESSAGE_TYPE_ICONS,
    MESSAGE_TYPE_LABELS,
    getMessageTypeColors,
} from '../../../_lib/messageTypeConstants';
import { ActionsEditor, MessagePreview } from '../components/forms';
import type { WorkflowNode, ValidationDetail, MessageType } from '../../../_lib/types';

// Import sections
import {
    BodySection,
    FooterSection,
    MediaSection,
    LocationSection,
    ContactSection,
    ReactionSection,
    TemplateSection,
    FlowSection,
    InteractiveHeaderSection,
    SubtypeSelector,
    TextOptionsSection,
} from './sections';

// ============================================================================
// Props
// ============================================================================

interface NodePropertiesFormProps {
    node: WorkflowNode;
    validationErrors: ValidationDetail[];
}

// ============================================================================
// Message Type Label Helper
// ============================================================================

const getBodyLabel = (type: MessageType): string => {
    switch (type) {
        case 'image':
        case 'video':
        case 'document':
        case 'audio':
            return 'Caption';
        default:
            return 'Body Text';
    }
};

const getBodyMaxLength = (type: MessageType): number => {
    switch (type) {
        case 'interactive':
            return 1024;
        default:
            return 4096;
    }
};

// ============================================================================
// Media Types
// ============================================================================

const MEDIA_TYPES: MessageType[] = ['image', 'video', 'document', 'audio', 'sticker'];

// ============================================================================
// Component
// ============================================================================

export function NodePropertiesForm({ node, validationErrors }: NodePropertiesFormProps) {
    const actions = useActionsForNode(node.id);
    const { addAction, updateAction, removeAction } = useActionStore();

    const formState = useNodeFormState(node);
    const {
        bodyData, setBodyData, handleBodyBlur,
        headerData, setHeaderData, handleHeaderDataBlur,
        footerData, setFooterData, handleFooterBlur,
        headerType, handleHeaderTypeChange,
        subtype, handleSubtypeChange,
        enablePreview, handlePreviewChange,
        maxActions, handleNodeUpdate,
    } = formState;

    // Node colors and icons
    const typeColors = useMemo(() => getMessageTypeColors(node.type), [node.type]);
    const TypeIcon = MESSAGE_TYPE_ICONS[node.type];
    const typeLabel = MESSAGE_TYPE_LABELS[node.type];

    // Check if type needs body section
    const showBodySection = ['text', 'interactive', 'image', 'video', 'document'].includes(node.type);
    const isMediaType = MEDIA_TYPES.includes(node.type);

    return (
        <div className="h-full flex flex-col overflow-hidden">
            {/* Header */}
            <div className={`flex items-center gap-3 px-4 py-3 border-b ${typeColors.bg}`}>
                <div className={`p-2 rounded-lg ${typeColors.bg}`}>
                    <TypeIcon className={`w-5 h-5 ${typeColors.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{typeLabel}</h3>
                    <p className="text-xs text-muted-foreground truncate">
                        ID: {node.id.slice(0, 8)}...
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="properties" className="flex-1 flex flex-col overflow-hidden">
                <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                    <TabsTrigger value="properties" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                        Properties
                    </TabsTrigger>
                    <TabsTrigger value="actions" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                        Actions ({actions.length})
                    </TabsTrigger>
                    <TabsTrigger value="preview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                        Preview
                    </TabsTrigger>
                </TabsList>

                {/* Properties Tab */}
                <TabsContent value="properties" className="flex-1 overflow-y-auto p-4 space-y-4 mt-0">
                    {/* Node ID (Read-only) */}
                    <div className="space-y-1">
                        <Label className="text-sm">Node ID</Label>
                        <Input
                            value={node.id}
                            readOnly
                            className="h-9 bg-muted/50 cursor-not-allowed"
                        />
                    </div>

                    {/* Interactive-specific: Subtype Selector */}
                    {node.type === 'interactive' && (
                        <>
                            <Separator />
                            <div className="space-y-2">
                                <Label className="text-sm">Message Type</Label>
                                <SubtypeSelector value={subtype} onChange={handleSubtypeChange} />
                            </div>
                            <InteractiveHeaderSection
                                headerType={headerType}
                                headerData={headerData}
                                onHeaderTypeChange={handleHeaderTypeChange}
                                onHeaderDataChange={setHeaderData}
                                onBlur={handleHeaderDataBlur}
                            />
                        </>
                    )}

                    {/* Media URL Section */}
                    {isMediaType && (
                        <>
                            <Separator />
                            <MediaSection
                                node={node}
                                onUpdate={handleNodeUpdate}
                                value={headerData}
                                onChange={setHeaderData}
                                onBlur={handleHeaderDataBlur}
                                mediaType={node.type as 'image' | 'video' | 'document' | 'audio' | 'sticker'}
                            />
                        </>
                    )}

                    {/* Body Section */}
                    {showBodySection && (
                        <>
                            <Separator />
                            <BodySection
                                node={node}
                                onUpdate={handleNodeUpdate}
                                value={bodyData}
                                onChange={setBodyData}
                                onBlur={handleBodyBlur}
                                label={getBodyLabel(node.type)}
                                maxLength={getBodyMaxLength(node.type)}
                            />
                        </>
                    )}

                    {/* Footer Section (interactive only) */}
                    {node.type === 'interactive' && (
                        <>
                            <Separator />
                            <FooterSection
                                value={footerData}
                                onChange={setFooterData}
                                onBlur={handleFooterBlur}
                            />
                        </>
                    )}

                    {/* Text Options */}
                    {node.type === 'text' && (
                        <>
                            <Separator />
                            <TextOptionsSection
                                enablePreview={enablePreview}
                                onChange={handlePreviewChange}
                            />
                        </>
                    )}

                    {/* Type-specific sections */}
                    {node.type === 'location' && (
                        <>
                            <Separator />
                            <LocationSection node={node} onUpdate={handleNodeUpdate} />
                        </>
                    )}

                    {node.type === 'contact' && (
                        <>
                            <Separator />
                            <ContactSection node={node} onUpdate={handleNodeUpdate} />
                        </>
                    )}

                    {node.type === 'reaction' && (
                        <>
                            <Separator />
                            <ReactionSection node={node} onUpdate={handleNodeUpdate} />
                        </>
                    )}

                    {node.type === 'template' && (
                        <>
                            <Separator />
                            <TemplateSection node={node} onUpdate={handleNodeUpdate} />
                        </>
                    )}

                    {node.type === 'flow' && (
                        <>
                            <Separator />
                            <FlowSection node={node} onUpdate={handleNodeUpdate} />
                        </>
                    )}
                </TabsContent>

                {/* Actions Tab */}
                <TabsContent value="actions" className="flex-1 overflow-y-auto p-4 mt-0">
                    <ActionsEditor
                        nodeId={node.id}
                        nodeType={node.type}
                        subtype={subtype}
                        actions={actions}
                        maxActions={maxActions}
                        onAddAction={() => addAction(node.id, 'reply')}
                        onUpdateAction={updateAction}
                        onRemoveAction={removeAction}
                        onReorderActions={(reorderedActions) => {
                            useActionStore.getState().reorderNodeActions(node.id, reorderedActions);
                        }}
                    />
                </TabsContent>

                {/* Preview Tab */}
                <TabsContent value="preview" className="flex-1 overflow-y-auto p-4 mt-0">
                    <MessagePreview node={node} actions={actions} bodyData={bodyData} footerData={footerData} />
                </TabsContent>
            </Tabs>
        </div>
    );
}

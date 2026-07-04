/**
 * WhatsApp Workflow Builder - Canvas Settings Dialog
 * ===================================================
 * Full-featured settings dialog with sidebar navigation.
 * Includes keyboard shortcuts and search functionality.
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { Settings, Search, Keyboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useCanvasSettingsStore } from '../../../_store';
import { SETTINGS_SECTIONS, type SectionId } from './constants';
import {
    CanvasSection,
    TriggersSection,
    ConnectionsSection,
    NodesSection,
    LayoutSection,
    StatsSection,
} from './components';

// ============================================================================
// Keyboard Shortcuts Configuration
// ============================================================================

const KEYBOARD_SHORTCUTS = [
    { key: 'M', ctrl: true, label: 'Toggle Minimap', action: 'toggleMinimap' },
    { key: 'G', ctrl: true, label: 'Toggle Grid', action: 'toggleGrid' },
    { key: 'S', ctrl: true, shift: true, label: 'Toggle Snap to Grid', action: 'toggleSnap' },
    { key: 'T', ctrl: true, label: 'Toggle Triggers', action: 'toggleTriggers' },
    { key: 'A', ctrl: true, shift: true, label: 'Toggle Animated Edges', action: 'toggleAnimated' },
] as const;

// ============================================================================
// Settings Dialog Component
// ============================================================================

export function CanvasSettingsDialog() {
    const [activeSection, setActiveSection] = useState<SectionId>('canvas');
    const [searchQuery, setSearchQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const settings = useCanvasSettingsStore();

    // Filter sections based on search
    const filteredSections = useMemo(() => {
        if (!searchQuery.trim()) return SETTINGS_SECTIONS;
        const query = searchQuery.toLowerCase();
        return SETTINGS_SECTIONS.filter(s =>
            s.label.toLowerCase().includes(query) ||
            s.id.toLowerCase().includes(query)
        );
    }, [searchQuery]);

    // Global keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Only handle when dialog is closed or always for certain shortcuts
            if (e.ctrlKey || e.metaKey) {
                switch (e.key.toLowerCase()) {
                    case 'm':
                        e.preventDefault();
                        settings.toggleMinimap();
                        break;
                    case 'g':
                        if (!e.shiftKey) {
                            e.preventDefault();
                            settings.setShowGrid(!settings.showGrid);
                        }
                        break;
                    case 's':
                        if (e.shiftKey) {
                            e.preventDefault();
                            settings.setSnapToGrid(!settings.snapToGrid);
                        }
                        break;
                    case 't':
                        if (!e.shiftKey) {
                            e.preventDefault();
                            settings.setShowTriggers(!settings.showTriggers);
                        }
                        break;
                    case 'a':
                        if (e.shiftKey) {
                            e.preventDefault();
                            settings.setEdgeAnimated(!settings.edgeAnimated);
                        }
                        break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [settings]);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="h-8 w-8 border-2">
                    <Settings className="w-4 h-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl max-w-2xl p-0 gap-0 overflow-hidden">
                {/* Fixed Header with Search */}
                <DialogHeader className="px-4 py-2 border-b shrink-0 bg-muted/30">
                    <div className="flex items-center justify-between">
                        <DialogTitle className="flex items-center gap-2 text-sm font-semibold">
                            <Settings className="w-4 h-4" />
                            Canvas Settings
                        </DialogTitle>
                        <div className="flex items-center gap-2 mr-7">
                            {/* Search Input */}
                            <div className="relative">
                                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                                <Input
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="h-7 w-32 pl-7 text-xs"
                                />
                            </div>
                            {/* Shortcuts Help */}
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-7 w-7">
                                        <Keyboard className="w-3.5 h-3.5" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent align="end" className="p-2">
                                    <div className="text-xs font-medium mb-2">Keyboard Shortcuts</div>
                                    <div className="space-y-1">
                                        {KEYBOARD_SHORTCUTS.map((shortcut) => (
                                            <div key={shortcut.label} className="flex items-center justify-between text-xs">
                                                <span className="text-muted-foreground">{shortcut.label}</span>
                                                <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono">
                                                    {shortcut.ctrl && 'Ctrl+'}{'shift' in shortcut && shortcut.shift && 'Shift+'}{shortcut.key}
                                                </kbd>
                                            </div>
                                        ))}
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                </DialogHeader>

                {/* Main Content - Fixed Height */}
                <div className="flex h-[440px]">
                    {/* Sidebar */}
                    <div className="w-[120px] border-r bg-muted/20 p-1 shrink-0">
                        {filteredSections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                className={cn(
                                    'w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs font-medium transition-colors',
                                    activeSection === section.id
                                        ? 'bg-primary text-primary-foreground'
                                        : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                                )}
                            >
                                <section.icon className="w-3.5 h-3.5" />
                                {section.label}
                            </button>
                        ))}
                        {filteredSections.length === 0 && (
                            <div className="px-2 py-4 text-xs text-muted-foreground text-center">
                                No results
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 overflow-y-auto">
                        {activeSection === 'canvas' && <CanvasSection settings={settings} />}
                        {activeSection === 'triggers' && <TriggersSection settings={settings} />}
                        {activeSection === 'connections' && <ConnectionsSection settings={settings} />}
                        {activeSection === 'nodes' && <NodesSection settings={settings} />}
                        {activeSection === 'layout' && <LayoutSection settings={settings} />}
                        {activeSection === 'stats' && <StatsSection settings={settings} />}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

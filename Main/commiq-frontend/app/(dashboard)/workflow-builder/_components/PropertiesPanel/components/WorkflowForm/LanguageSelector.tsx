/**
 * Language Selector Component
 * ===========================
 * Searchable combobox for selecting workflow language.
 */

'use client';

import { memo, useState } from 'react';
import { Globe, Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { WHATSAPP_LANGUAGES, getLanguageName } from '../../../../_lib/languages';

// ============================================================================
// Props Interface
// ============================================================================

export interface LanguageSelectorProps {
    value: string;
    onChange: (language: string) => void;
}

// ============================================================================
// Component
// ============================================================================

function LanguageSelectorComponent({ value, onChange }: LanguageSelectorProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <Label>Language</Label>
            </div>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className={cn(
                            "w-[130px] justify-between",
                            "border ring-1 ring-muted border-border bg-background",
                            "hover:bg-muted/50 hover:border-muted-foreground/50",
                            "transition-colors"
                        )}
                    >
                        <span className="truncate text-sm">
                            {value ? getLanguageName(value) : 'Select...'}
                        </span>
                        <ChevronsUpDown className="ml-1 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className={cn(
                        "w-[280px] p-0",
                        "border border-border bg-popover",
                        "shadow-lg rounded-lg overflow-hidden"
                    )}
                >
                    <Command className="bg-transparent">
                        <div className="border-b border-border bg-muted/30">
                            <CommandInput
                                placeholder="Search language..."
                                className={cn(
                                    "h-4 px-2 bg-background border border-border rounded-md",
                                    "focus:ring-1 focus:ring-primary/50 focus:border-primary",
                                    "placeholder:text-muted-foreground/60"
                                )}
                            />
                        </div>
                        <CommandList className="max-h-[280px] overflow-y-auto scrollbar-thin">
                            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                                No language found.
                            </CommandEmpty>
                            <CommandGroup>
                                {WHATSAPP_LANGUAGES.map((lang) => (
                                    <CommandItem
                                        key={lang.code}
                                        value={`${lang.name} ${lang.nativeName}`}
                                        onSelect={() => {
                                            onChange(lang.code);
                                            setOpen(false);
                                        }}
                                        className={cn(
                                            "flex items-center gap-2 px-3 py-2 cursor-pointer",
                                            "hover:bg-muted/60 transition-colors",
                                            value === lang.code && "bg-primary/10"
                                        )}
                                    >
                                        <Check
                                            className={cn(
                                                'h-4 w-4 text-primary',
                                                value === lang.code ? 'opacity-100' : 'opacity-0'
                                            )}
                                        />
                                        <span className="flex-1 text-sm text-foreground">{lang.name}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {lang.nativeName}
                                        </span>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}

export const LanguageSelector = memo(LanguageSelectorComponent);

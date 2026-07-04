# NewWorkflows Component - Complete Technical Documentation

> **Version:** 1.0  
> **Last Updated:** January 2026  
> **Author:** Frontend Development Team

---

## Table of Contents

1. [Component Overview](#1-component-overview)
2. [Architecture Overview](#2-architecture-overview)
3. [Folder Structure](#3-folder-structure)
4. [Core Components](#4-core-components)
   - 4.1 [index.jsx - Entry Point](#41-indexjsx---entry-point)
   - 4.2 [CanvasArea.jsx](#42-canvasareajsx)
   - 4.3 [CanvasToolbar.jsx](#43-canvastoolbarjsx)
   - 4.4 [MessageNode.jsx](#44-messagenodejsx)
   - 4.5 [DraggableNode.jsx](#45-draggablenodejsx)
   - 4.6 [ConnectionLine.jsx](#46-connectionlinejsx)
   - 4.7 [TriggerNode.jsx](#47-triggernodejsx)
   - 4.8 [LayoutControls.jsx](#48-layoutcontrolsjsx)
5. [Properties Panel Components](#5-properties-panel-components)
   - 5.1 [PropertiesPanel.jsx](#51-propertiespaneljsx)
   - 5.2 [MessageNodeProperties.jsx](#52-messagenodepropertiesjsx)
   - 5.3 [ActionsSection.jsx](#53-actionssectionjsx)
   - 5.4 [MessagePreview.jsx](#54-messagepreviewjsx)
   - 5.5 [WorkflowProperties.jsx](#55-workflowpropertiesjsx)
   - 5.6 [ValidationBadge.jsx](#56-validationbadgejsx)
6. [State Management - Zustand Stores](#6-state-management---zustand-stores)
   - 6.1 [Store Architecture](#61-store-architecture)
   - 6.2 [nodeStore.js](#62-nodestorejs)
   - 6.3 [actionStore.js](#63-actionstorejs)
   - 6.4 [canvasStore.js](#64-canvasstorejs)
   - 6.5 [selectionStore.js](#65-selectionstorejs)
   - 6.6 [metadataStore.js](#66-metadatastorejs)
   - 6.7 [layoutStore.js](#67-layoutstorejs)
   - 6.8 [constants.js](#68-constantsjs)
   - 6.9 [Store Index & Helpers](#69-store-index--helpers)
7. [Custom Hooks](#7-custom-hooks)
   - 7.1 [useNode.js](#71-usenodejs)
   - 7.2 [useAction.js](#72-useactionjs)
8. [Utility Functions](#8-utility-functions)
   - 8.1 [Layout Utilities](#81-layout-utilities)
   - 8.2 [Validation Utilities](#82-validation-utilities)
   - 8.3 [Serialization Utilities](#83-serialization-utilities)
9. [Type Definitions & Schemas](#9-type-definitions--schemas)
   - 9.1 [messageType.js - Zod Schemas](#91-messagetypejs---zod-schemas)
   - 9.2 [actionsTypes.js](#92-actionstypesjs)
   - 9.3 [formSchema.js](#93-formschemajs)
10. [API Integration](#10-api-integration)
11. [Data Flow Diagrams](#11-data-flow-diagrams)
12. [Styling Guide](#12-styling-guide)
13. [Use Cases & Examples](#13-use-cases--examples)
14. [Best Practices](#14-best-practices)
15. [Performance Considerations](#15-performance-considerations)
16. [Troubleshooting Guide](#16-troubleshooting-guide)

---

## 1. Component Overview

### Purpose

The **NewWorkflows** component is a comprehensive visual workflow builder designed for creating WhatsApp Business API message automation flows. It provides a drag-and-drop canvas interface where users can design, connect, and configure message nodes to build complex conversational workflows.

### Key Features

| Feature | Description |
|---------|-------------|
| **Visual Canvas Editor** | Infinite canvas with zoom (20%-300%), pan, and grid background |
| **Multiple Message Types** | Text, Image, Video, Document, Interactive, Location, Contact |
| **Interactive Subtypes** | Reply buttons (max 3), List menus (max 10), CTA buttons (max 2) |
| **Real-time Validation** | Zod schema validation against WhatsApp API constraints |
| **Trigger System** | Exact match, starts with, ends with, contains, event triggers |
| **Auto Layout** | Dagre-style layout with 4 direction options |
| **Live Preview** | WhatsApp-style message bubble preview |
| **Connection Management** | Bezier curve connections with collision detection |

### Problem Statement

Building WhatsApp chatbot flows traditionally requires:
- Deep understanding of WhatsApp Business API message formats
- Complex JSON structure management
- Manual validation of message constraints
- Difficulty visualizing conversation flow

This component solves these problems by providing:
- Visual no-code interface for flow creation
- Automatic validation against WhatsApp constraints
- Real-time preview of message appearance
- Intuitive drag-and-drop node connections

### Technology Stack

| Technology | Purpose |
|------------|---------|
| React 18+ | UI Framework |
| Zustand | State Management |
| Immer | Immutable State Updates |
| Zod | Schema Validation |
| Tailwind CSS | Styling |
| shadcn/ui | UI Component Library |
| Lucide React | Icon Library |
| React Flow | Bezier Path Calculations |
| UUID | Unique ID Generation |

---

## 2. Architecture Overview

### Component Hierarchy

```
NewWorkflow (index.jsx)
├── CanvasToolbar
│   └── LayoutControls
├── CanvasArea
│   ├── TriggerNode (multiple)
│   ├── DraggableNode (multiple)
│   │   └── MessageNode
│   └── ConnectionLine (SVG, multiple)
└── PropertiesPanel
    ├── MessageNodeProperties (when node selected)
    │   ├── ValidationBadge
    │   ├── ActionTabPanel
    │   └── MessagePreview
    └── WorkflowPropertiesSection (when no node selected)
```

### State Architecture

```
Zustand Stores
├── nodeStore          → Workflow nodes (messages)
├── actionStore        → Connections/actions between nodes
├── canvasStore        → Zoom, pan, viewport state
├── selectionStore     → Currently selected node/action
├── metadataStore      → Workflow name, triggers, language
└── layoutStore        → Auto-layout algorithm state
```

### Data Flow Pattern

```
User Interaction → Custom Hook → Zustand Store → React Re-render
                                      ↓
                              Validation Layer
                                      ↓
                              API Integration
```

---

## 3. Folder Structure

```
frontend/src/pages/newWorkflows/
├── index.jsx                              # Main entry point
└── components/
    ├── CanvasArea.jsx                     # Canvas rendering (395 lines)
    ├── CanvasToolbar.jsx                  # Top toolbar (121 lines)
    ├── ConnectionLine.jsx                 # SVG connections (61 lines)
    ├── DraggableNode.jsx                  # Drag wrapper (86 lines)
    ├── LayoutControls.jsx                 # Layout dropdown (122 lines)
    ├── MessageNode.jsx                    # Node visual (233 lines)
    ├── PropertiesPanel.jsx                # Right sidebar (33 lines)
    ├── TriggerNode.jsx                    # Trigger display (99 lines)
    └── PropertiesPanel/
        ├── ActionsSection.jsx             # Action management (205 lines)
        ├── MessageNodeProperties.jsx      # Node editor (459 lines)
        ├── MessagePreview.jsx             # WhatsApp preview (198 lines)
        ├── ValidationBadge.jsx            # Status badge (24 lines)
        └── WorkflowProperties.jsx         # Workflow settings (220 lines)

Related Directories:
├── store/workflow/                        # Zustand stores
│   ├── index.js
│   ├── nodeStore.js
│   ├── actionStore.js
│   ├── canvasStore.js
│   ├── selectionStore.js
│   ├── metadataStore.js
│   ├── layoutStore.js
│   └── constants.js
├── store/hooks/                           # Custom hooks
│   ├── useNode.js
│   ├── useAction.js
│   └── useCanvas.js
├── utils/layout/                          # Layout utilities
│   ├── dimensions.js
│   ├── collision.js
│   └── positioning.js
├── utils/validation/                      # Validation utilities
│   └── nodeSchema.js
├── utils/serialization/                   # Data serialization
│   └── workflowData.js
├── types/                                 # Type definitions
│   ├── messageType.js
│   ├── actionsTypes.js
│   └── formSchema.js
└── api/                                   # API services
    └── workflowService.js
```

---

## 4. Core Components

### 4.1 index.jsx - Entry Point

**File:** `frontend/src/pages/newWorkflows/index.jsx`  
**Lines:** 20  
**Purpose:** Root component that composes the main layout structure.

#### Complete Source Code

```jsx
import CanvasToolbar from './components/CanvasToolbar'
import CanvasArea from './components/CanvasArea'
import PropertiesPanel from './components/PropertiesPanel'

export default function NewWorkflow() {
  return (
    <div className="flex flex-col h-full w-full bg-gray-50">
      <CanvasToolbar />
      <div className="flex h-full w-full overflow-hidden">
        <div className="flex-1">
          <CanvasArea />
        </div>
        <div className="flex h-full bg-white">
          <PropertiesPanel />
        </div>
      </div>
    </div>
  )
}
```

#### Layout Structure

| Section | Component | CSS Classes |
|---------|-----------|-------------|
| Container | `div` | `flex flex-col h-full w-full bg-gray-50` |
| Header | `CanvasToolbar` | sticky top toolbar |
| Main Content | `div` | `flex h-full w-full overflow-hidden` |
| Canvas Area | `CanvasArea` | `flex-1` (takes remaining space) |
| Properties Panel | `PropertiesPanel` | `w-96` fixed width sidebar |

---

### 4.2 CanvasArea.jsx

**File:** `frontend/src/pages/newWorkflows/components/CanvasArea.jsx`  
**Lines:** 395  
**Purpose:** Main interactive canvas for workflow visualization and manipulation.

#### Key Responsibilities

1. **Canvas Rendering** - Dot grid background with zoom-responsive sizing
2. **Pan & Zoom** - Mouse drag panning, Ctrl+scroll zooming
3. **Node Rendering** - Maps store nodes to DraggableNode components
4. **Connection Lines** - SVG bezier curves between connected nodes
5. **Trigger Display** - Shows workflow triggers connected to start node
6. **Temporary Connections** - Visual feedback during connection creation
7. **Zoom Controls** - Bottom-left zoom in/out/reset buttons

#### Complete Source Code

```jsx
// frontend/src/pages/workflows/components/CanvasArea.jsx
import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react'
import { useActionStore, useCanvasStore, useNodeStore, useSelectionStore, useMetadataStore } from '@/store/workflow'
import DraggableNode from './DraggableNode'
import ConnectionLine from './ConnectionLine'
import TriggerNode from './TriggerNode'
import {
  MessageSquare,
  ZoomIn,
  ZoomOut,
  RefreshCcw,
  Move,
  ZoomInIcon,
  ZoomOutIcon,
} from 'lucide-react'
import { getBezierPath } from 'reactflow'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export default function CanvasArea() {
  const canvasRef = useRef(null)

  const {
    pan,
    setPan,
    zoom,
    panMode,
    setPanMode,
    zoomIn,
    zoomOut,
    zoomReset,
    zoomToPoint,
    getZoomPercentage,
  } = useCanvasStore()

  const { nodes } = useNodeStore()
  const {
    actions,
    cancelConnection,
    connectingFrom,
    lastConnectionError,
    clearLastConnectionError,
  } = useActionStore()
  const { selectNode } = useSelectionStore()
  const { metadata } = useMetadataStore()

  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPanMode(true)
        selectNode(null)
      }
      if (e.key === 'Escape') cancelConnection()
    }
    const handleKeyUp = (e) => {
      if (e.key === ' ') setPanMode(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [setPanMode, cancelConnection, selectNode])

  // Mouse handlers for pan
  const handleMouseDown = useCallback(
    (e) => {
      if (e.button !== 0) return

      // Clicked on empty canvas
      selectNode(null)
      setPanMode(true)
      setIsPanning(true)
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
      if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing'
    },
    [pan, selectNode, setPanMode]
  )

  const handleMouseMove = useCallback(
    (e) => {
      if (isPanning) {
        setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y })
      }
      setMousePos({
        x: (e.clientX - pan.x) / zoom,
        y: (e.clientY - pan.y) / zoom,
      })
    },
    [isPanning, panStart, setPan, pan, zoom]
  )

  const handleMouseUp = useCallback(() => {
    setIsPanning(false)
    if (canvasRef.current) canvasRef.current.style.cursor = panMode ? 'grabbing' : 'grab'
  }, [panMode])

  // Zoom handler
  const handleWheel = useCallback(
    (e) => {
      if (!e.ctrlKey) return
      e.preventDefault()
      const delta = e.deltaY * -0.001 * 20 // Scale for smoother zoom
      const point = { x: e.clientX, y: e.clientY }
      zoomToPoint(delta, point)
    },
    [zoomToPoint]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas) {
      canvas.addEventListener('wheel', handleWheel, { passive: false })
    }
    return () => {
      if (canvas) canvas.removeEventListener('wheel', handleWheel)
    }
  }, [handleWheel])

  // Temporary connection path while dragging
  const tempConnectionPath = useMemo(() => {
    if (!connectingFrom) return null
    const sourceNode = nodes.find((n) => n.id === connectingFrom.nodeId)
    if (!sourceNode) return null

    const sourceWidth = 256
    const sourceHeight = 120
    const sourceX = sourceNode.position.x + sourceWidth
    const sourceY = sourceNode.position.y + sourceHeight / 2

    const [path] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition: 'right',
      targetX: mousePos.x,
      targetY: mousePos.y,
      targetPosition: 'left',
    })
    return path
  }, [connectingFrom, nodes, mousePos])

  // Find start node (node not targeted by any action)
  const startNode = useMemo(() => {
    const targetedIds = new Set(actions.filter(a => a.to || a.to_message_id).map(a => a.to || a.to_message_id))
    return nodes.find(n => !targetedIds.has(n.id))
  }, [nodes, actions])

  // Position triggers to the left of start node
  const triggerPositions = useMemo(() => {
    if (!startNode || !metadata.triggers || metadata.triggers.length === 0) return []
    
    const triggerSpacing = 120
    const triggerX = startNode.position.x - 250
    const startY = startNode.position.y - ((metadata.triggers.length - 1) * triggerSpacing) / 2
    
    return metadata.triggers.map((trigger, idx) => ({
      trigger,
      position: { x: triggerX, y: startY + (idx * triggerSpacing) },
      timestamp: metadata.created_at
    }))
  }, [startNode, metadata])

  // Clear transient connection error after timeout
  useEffect(() => {
    if (!lastConnectionError) return
    const t = setTimeout(() => {
      clearLastConnectionError()
    }, 3000)
    return () => clearTimeout(t)
  }, [lastConnectionError, clearLastConnectionError])

  return (
    <div className="relative h-full w-full">
      <div
        ref={canvasRef}
        className="absolute inset-0 overflow-hidden bg-white h-full"
        style={{
          cursor: isPanning || panMode ? 'grabbing' : 'grab',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        aria-label="Workflow Canvas"
      >
        {/* Canvas Background */}
        <div
          className="canvas-background absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(156,163,175,0.3) 1px, transparent 1px)',
            backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
            backgroundColor: '#f9fafb',
          }}
        />

        {/* Zoom & Pan Wrapper */}
        <div
          className="absolute inset-0 transition-transform duration-100"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
          }}
        >
          {/* transient connection error toast */}
          {lastConnectionError && (
            <div
              className="absolute left-1/2 -translate-x-1/2 top-6 z-50 pointer-events-auto"
              style={{
                transform: `translate(${-pan.x}px, ${-pan.y}px) scale(${1 / Math.max(zoom, 0.2)})`,
              }}
            >
              <div className="bg-red-600 text-white py-2 px-3 rounded shadow-md text-sm">
                {lastConnectionError.message}
              </div>
            </div>
          )}

          {/* Connection Lines */}
          <svg
            className="absolute inset-0 pointer-events-none w-full h-full overflow-visible"
            style={{ zIndex: 5 }}
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="2.5"
                orient="auto"
                markerUnits="strokeWidth"
              >
                <path d="M0,0 L0,5 L7.5,2.5 z" fill="#3b82f6" />
              </marker>
              <marker
                id="arrowhead-trigger"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="2.5"
                orient="auto"
                markerUnits="strokeWidth"
              >
                <path d="M0,0 L0,5 L7.5,2.5 z" fill="#9333ea" />
              </marker>
            </defs>
            {/* Trigger to Start Node Connections */}
            {startNode && triggerPositions.map((triggerData, idx) => {
              const triggerX = triggerData.position.x + 180
              const triggerY = triggerData.position.y + 50
              const startX = startNode.position.x
              const startY = startNode.position.y + 60
              
              const [path] = getBezierPath({
                sourceX: triggerX,
                sourceY: triggerY,
                sourcePosition: 'right',
                targetX: startX,
                targetY: startY,
                targetPosition: 'left',
              })
              
              return (
                <path
                  key={`trigger-connection-${idx}`}
                  d={path}
                  fill="none"
                  stroke="#9333ea"
                  strokeWidth={2}
                  opacity={0.6}
                  markerEnd="url(#arrowhead-trigger)"
                />
              )
            })}
            
            {actions
              .filter((a) => a.to)
              .map((act) => (
                <ConnectionLine key={act.id} action={act} nodes={nodes} />
              ))}
            {tempConnectionPath && (
              <path
                d={tempConnectionPath}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={2}
                strokeDasharray="5,5"
                markerEnd="url(#arrowhead)"
              />
            )}
          </svg>

          {/* Trigger Nodes */}
          {triggerPositions.map((triggerData, idx) => (
            <TriggerNode
              key={`trigger-${idx}`}
              trigger={triggerData.trigger}
              position={triggerData.position}
              timestamp={triggerData.timestamp}
            />
          ))}

          {/* Nodes */}
          <div
            style={{ position: 'relative', zIndex: 10 }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {nodes.map((node) => (
              <DraggableNode key={node.id} node={node} />
            ))}
          </div>

          {/* Empty Canvas Placeholder */}
          {nodes.length === 0 && (
            <div
              className="absolute pointer-events-none select-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[var(--scale)]"
              style={{ '--scale': 1 / Math.max(zoom, 0.5) }}
            >
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-12 max-w-md text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-12 h-12 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Create Your First Message
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  Click on any message type in the toolbar above to start building your workflow
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                  <div className="flex items-center justify-center gap-2 p-2 bg-gray-50 rounded">
                    <div className="w-3 h-3 rounded-full bg-blue-400" />
                    Drag to move
                  </div>
                  <div className="flex items-center justify-center gap-2 p-2 bg-gray-50 rounded">
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    Click to edit
                  </div>
                  <div className="flex items-center justify-center gap-2 p-2 bg-gray-50 rounded col-span-2">
                    <div className="w-3 h-3 rounded-full bg-purple-400" />
                    Dots on nodes to connect
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/*Zoom control*/}
        <ButtonGroup
          orientation="horizontal"
          aria-label="Zoom controls"
          className="absolute left-5 bottom-5 h-fit gap-0.5 "
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" onClick={zoomIn}>
                <ZoomInIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom In</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" onClick={zoomReset} className="!px-2 !font-base">
                {getZoomPercentage()} %
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom Reset</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" onClick={zoomOut}>
                <ZoomOutIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom Out</TooltipContent>
          </Tooltip>
        </ButtonGroup>
      </div>
    </div>
  )
}
```

#### Key Features Explained

**1. Canvas Background Pattern:**
```jsx
style={{
  backgroundImage: 'radial-gradient(circle, rgba(156,163,175,0.3) 1px, transparent 1px)',
  backgroundSize: `${20 * zoom}px ${20 * zoom}px`,  // Scales with zoom
  backgroundPosition: `${pan.x}px ${pan.y}px`,        // Moves with pan
  backgroundColor: '#f9fafb',
}}
```

**2. Zoom-to-Point Algorithm:**
The canvas zooms toward the mouse cursor position, maintaining the point under the cursor stable.

**3. Keyboard Shortcuts:**
| Key | Action |
|-----|--------|
| `Escape` | Cancel connection / Deselect node / Enable pan mode |
| `Space` (release) | Disable pan mode |

**4. SVG Arrow Markers:**
Two marker definitions for connection arrows - blue for node connections, purple for trigger connections.

---

### 4.3 CanvasToolbar.jsx

**File:** `frontend/src/pages/newWorkflows/components/CanvasToolbar.jsx`  
**Lines:** 121  
**Purpose:** Top toolbar with node type buttons, workflow name input, and save functionality.

#### Complete Source Code

```jsx
import React from 'react'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import {
  ZoomIn,
  ZoomOut,
  MessageSquare,
  Image,
  Video,
  FileText,
  MousePointer,
  MapPinned,
  Contact,
  Save,
  Command,
  Workflow,
  ClipboardPlus,
} from 'lucide-react'
import { useMetadataStore, getWorkflowState } from '@/store/workflow'
import { useNode } from '@/store/hooks/useNode'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Label } from '@/components/ui/label'
import { LayoutControls } from './LayoutControls'
import { toast } from "sonner"
import { workflowService } from '@/api/workflowService'

const typeChips = [
  { id: 'text', label: 'Text', icon: MessageSquare, disabled: false },
  { id: 'image', label: 'Image', icon: Image, disabled: false },
  { id: 'video', label: 'Video', icon: Video, disabled: false },
  { id: 'document', label: 'Document', icon: FileText, disabled: false },
  { id: 'interactive', label: 'Interactive', icon: MousePointer, disabled: false },
  { id: 'location', label: 'Location', icon: MapPinned, disabled: false },
  //{ id: "contact", label: "Contact", icon: Contact, disabled: false },
  { id: 'flow', label: 'Flow', icon: ClipboardPlus, disabled: true },
  { id: 'workflow', label: 'Workflow', icon: Workflow, disabled: true },
]

export default function CanvasToolbar() {
  const { addNode } = useNode()
  const { setMetadata, metadata } = useMetadataStore()

  const handleSave = async () => {
    try {
      const payload = getWorkflowState()
      
      if (!payload.metadata.name) {
        toast.error("Please enter a workflow name")
        return
      }
      
      const response = await workflowService.createWorkflow(payload) 
      
      // Update metadata with the returned ID
      useMetadataStore.getState().setMetadata({ ...payload.metadata, id: response.workflow_id })
      
      toast.success("Workflow saved successfully")
      console.log('Saved workflow:', response)
    } catch (error) {
      console.error("Save failed", error)
      toast.error(error.response?.data?.message || "Failed to save workflow")
    }
  }

  return (
    <TooltipProvider>
      <div className="flex items-center justify-between p-3 border-b bg-white shadow-sm sticky top-0 z-30">
        <div className="flex flex-wrap gap-2">
          {typeChips.map(({ id, label, icon: IconComponent, disabled }) => (
            <Tooltip key={id}>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-1 hover:bg-blue-50 transition-colors"
                  onClick={() => addNode(id)}
                  disabled={disabled}
                >
                  <IconComponent className="w-4 h-4" />
                  <Label className="text-xs hidden xl:block">{label}</Label>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add {label} Node</TooltipContent>
            </Tooltip>
          ))}
        </div>

        <div className="flex items-center gap-2 border-l px-1.5">
          <LayoutControls />
          <InputGroup className="w-48">
            <InputGroupInput
              type="text"
              placeholder="Workflow name...."
              value={metadata.name || ''}
              onChange={(e) => setMetadata({ name: e.target.value })}
            />
            <InputGroupAddon>
              <Command />
            </InputGroupAddon>
          </InputGroup>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                className="flex items-center bg-green-300 border border-green-500 text-black"
                onClick={handleSave}
              >
                <Save className="w-4 h-4" />
                Save
              </Button>
            </TooltipTrigger>
            <TooltipContent>Save Workflow</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  )
}
```

#### Node Type Chips Configuration

| Type | Icon | Disabled | WhatsApp API Type |
|------|------|----------|-------------------|
| `text` | MessageSquare | No | `text` |
| `image` | Image | No | `image` |
| `video` | Video | No | `video` |
| `document` | FileText | No | `document` |
| `interactive` | MousePointer | No | `interactive` |
| `location` | MapPinned | No | `location` |
| `flow` | ClipboardPlus | Yes | Future feature |
| `workflow` | Workflow | Yes | Future feature |

---

### 4.4 MessageNode.jsx

**File:** `frontend/src/pages/newWorkflows/components/MessageNode.jsx`  
**Lines:** 233  
**Purpose:** Visual representation of a workflow message node.

#### Complete Source Code

```jsx
'use client'

import React, { useCallback, useMemo, useState } from 'react'
import { useActionStore, useNodeStore } from '@/store/workflow'
import {
  MessageSquare,
  Image as ImageIcon,
  Video,
  FileText,
  MousePointer,
  AlertCircle,
  Reply,
  List,
  MapPin,
  Users,
  Phone,
} from 'lucide-react'
import { BASE_DIMENSIONS } from '@/utils/layout/dimensions'
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from '@/components/ui/drawer'

// Mapping for node icons
const iconMap = {
  text: null,
  image: ImageIcon,
  video: Video,
  document: FileText,
  interactive: MousePointer,
  location: MapPin,
  contact: Users,
}

export default React.memo(function MessageNode({ node }) {
  const { validationErrors } = useNodeStore()
  const { startConnection, getActionsForNode } = useActionStore()

  const errors = validationErrors[node.id]
  const hasErrors = errors && errors.length > 0
  const actions = getActionsForNode(node.id) || []

  const Icon = iconMap[node.type] || MessageSquare

  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleConnectStart = useCallback(
    (actionId, e) => {
      e.stopPropagation()
      startConnection(node.id, actionId)
    },
    [node.id, startConnection]
  )

  const renderActions = useMemo(() => {
    // Non-interactive: show "Terminating Message"
    if (node.type !== 'interactive') {
      return (
        <div
          className="px-3"
          style={{
            height: `${BASE_DIMENSIONS.actionButtonHeight}px`,
            marginBottom: `${BASE_DIMENSIONS.actionSpacing}px`,
          }}
        >
          <div className="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-md text-xs">
            <AlertCircle className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-gray-500">Terminating Message</span>
          </div>
        </div>
      )
    }

    const colorMap = { reply: 'blue', list: 'purple', cta: 'green' }
    const iconMapSubtype = { reply: Reply, list: List, cta: Phone }
    const color = colorMap[node.subtype] || 'blue'
    const SubIcon = iconMapSubtype[node.subtype] || Reply

    // Inline actions if <= 3
    if (actions.length <= 3) {
      return (
        <div className="px-3 pb-3 flex flex-col" style={{ gap: `${BASE_DIMENSIONS.actionSpacing}px` }}>
          {actions.map((act) => (
            <div
              key={act.id}
              className={`relative flex items-center px-2 bg-${color}-50 border border-${color}-200 rounded-md text-xs hover:bg-${color}-100 transition-colors cursor-pointer`}
              style={{
                height: `${BASE_DIMENSIONS.actionButtonHeight}px`,
              }}
              onClick={(e) => handleConnectStart(act.id, e)}
            >
              <SubIcon className={`w-3.5 h-3.5 text-${color}-600`} />
              <span className="text-gray-700 truncate flex-1">{act.title || 'Untitled'}</span>
            </div>
          ))}
        </div>
      )
    }

    // More than 3 actions → single Menu button + Drawer
    return (
      <>
        <div className="px-3">
          <button
            className={`w-full flex items-center justify-center px-2 bg-${color}-50 border border-${color}-200 rounded-md text-xs hover:bg-${color}-100 transition-colors`}
            style={{ height: `${BASE_DIMENSIONS.actionButtonHeight}px` }}
            onClick={() => setDrawerOpen(true)}
          >
            <List className={`w-3.5 h-3.5 text-${color}-600 mr-2`} />
            <span className="text-gray-700">Menu</span>
          </button>
        </div>

        {/* Shadcn Drawer */}
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} direction="bottom">
          <DrawerContent className="p-4 pb-6 rounded-t-lg shadow-lg">
            <DrawerHeader>
              <DrawerTitle className="text-sm font-semibold text-gray-800">Available Actions</DrawerTitle>
            </DrawerHeader>

            <div className="flex flex-col space-y-2 mt-2">
              {actions.map((act) => (
                <div
                  key={act.id}
                  className="flex items-center px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md cursor-pointer border border-gray-200 transition-colors"
                  onClick={(e) => {
                    handleConnectStart(act.id, e)
                    setDrawerOpen(false)
                  }}
                >
                  <SubIcon className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-gray-800 text-sm truncate">{act.title || 'Untitled'}</span>
                </div>
              ))}
            </div>

            <DrawerFooter className="pt-4">
              <DrawerClose asChild>
                <button className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-sm text-gray-800 rounded-md transition-colors">
                  Close
                </button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </>
    )
  }, [node.type, node.subtype, actions, handleConnectStart, drawerOpen])

  const getNodeShadow = () => {
    if (node.status === 'invalid' || hasErrors) {
      return 'shadow-[0_4px_20px_rgba(239,68,68,0.4)]' // Red shadow for invalid
    }
    if (node.status === 'isolated') {
      return 'shadow-[0_4px_20px_rgba(245,158,11,0.4)]' // Amber shadow for isolated
    }
    return 'shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)]' // Default subtle shadow
  }

  return (
    <div
      className={`bg-white rounded-xl overflow-hidden transition-all duration-200 ${getNodeShadow()} ${
        node.isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      role="button"
      tabIndex={0}
      aria-selected={node.isSelected}
      style={{
        width: `${BASE_DIMENSIONS.width}px`,
        paddingBottom: `${BASE_DIMENSIONS.padding}px`,
      }}
    >
      {/* Header */}
      <div
        className="px-3 py-2.5 bg-gradient-to-r from-gray-50/80 to-white border-b border-gray-100 flex items-center justify-between"
        style={{ height: `${BASE_DIMENSIONS.headerHeight}px` }}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="p-1.5 bg-blue-100 rounded-lg">
            <Icon className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-xs font-semibold text-gray-800 truncate uppercase">
            {node.type}
          </span>
        </div>
        {hasErrors && <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />}
        {node.subtype && (
          <div className="px-1.5 py-0.5 bg-white/90 border border-gray-200 rounded text-[10px] font-medium text-gray-600 uppercase">
            {node.subtype}
          </div>
        )}
      </div>

      {/* Media Preview */}
      {['image', 'video', 'document'].includes(node.header_type) && (
        <div
          className="w-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-b border-gray-300"
          style={{ height: `${BASE_DIMENSIONS.mediaPreviewHeight}px` }}
        >
          {node.header_type === 'image' && (
            <ImageIcon className="w-8 h-8 text-gray-400 opacity-50" />
          )}
          {node.header_type === 'video' && (
            <Video className="w-8 h-8 text-gray-400 opacity-50" />
          )}
          {node.header_type === 'document' && (
            <FileText className="w-8 h-8 text-gray-400 opacity-50" />
          )}
        </div>
      )}

      {/* Body Preview */}
      <div className="relative">
        <div className="p-3 space-y-1.5" style={{ height: `${BASE_DIMENSIONS.bodyHeight}px` }}>
          <div className="h-2 bg-gray-200 rounded w-full" />
          <div className="h-2 bg-gray-200 rounded w-5/6" />
        </div>
        {node.footer_data && node.footer_data.length > 0 && (
          <div className="px-3 pb-3" style={{ height: `${BASE_DIMENSIONS.footerHeight}px` }}>
            <div className="h-1.5 bg-gray-100 rounded w-2/3" />
          </div>
        )}
        {renderActions}
      </div>
    </div>
  )
})
```

#### Node Status Shadow Map

| Status | Shadow Style | Color |
|--------|--------------|-------|
| `invalid` | `shadow-[0_4px_20px_rgba(239,68,68,0.4)]` | Red |
| `isolated` | `shadow-[0_4px_20px_rgba(245,158,11,0.4)]` | Amber |
| `valid` | `shadow-[0_2px_8px_rgba(0,0,0,0.08)]` | Gray |
| Selected | `ring-2 ring-blue-500` | Blue ring |

---

### 4.5 DraggableNode.jsx

**File:** `frontend/src/pages/newWorkflows/components/DraggableNode.jsx`  
**Lines:** 86  
**Purpose:** Wrapper component that adds drag-and-drop functionality to nodes.

#### Complete Source Code

```jsx
import React, { useState, useRef, useCallback, useEffect } from 'react'
import { useNodeStore, useActionStore, useSelectionStore } from '@/store/workflow'
import MessageNode from './MessageNode'

const DRAG_THRESHOLD = 5

export default function DraggableNode({ node }) {
  const { updateNodePosition } = useNodeStore()
  const { selectNode, selectedNodeId } = useSelectionStore()
  const { finishConnection, connectingFrom } = useActionStore()
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState(node.position)
  const nodeRef = useRef(null)
  const startPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    setPosition(node.position)
  }, [node.position])

  const handlePointerDown = useCallback(
    (e) => {
      if (e.button !== 0) return
      e.stopPropagation()

      startPos.current = { x: e.clientX, y: e.clientY }
      let dragStarted = false

      const handlePointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startPos.current.x
        const dy = moveEvent.clientY - startPos.current.y

        if (!dragStarted && (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD)) {
          dragStarted = true
          setIsDragging(true)
        }

        if (dragStarted) {
          setPosition({
            x: node.position.x + dx,
            y: node.position.y + dy,
          })
        }
      }

      const handlePointerUp = (upEvent) => {
        if (dragStarted) {
          const finalX = node.position.x + (upEvent.clientX - startPos.current.x)
          const finalY = node.position.y + (upEvent.clientY - startPos.current.y)
          updateNodePosition(node.id, { x: finalX, y: finalY })
        } else {
          if (connectingFrom) {
            finishConnection(node.id)
          } else {
            selectNode(node.id , node)
          }
        }

        setIsDragging(false)
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', handlePointerUp)
      }

      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', handlePointerUp)
    },
    [node.id, node.position, updateNodePosition, selectNode, connectingFrom, finishConnection]
  )

  return (
    <div
      ref={nodeRef}
      style={{
        position: 'absolute',
        top: position.y,
        left: position.x,
        zIndex: isDragging || selectedNodeId === node.id ? 20 : 10,
        transition: isDragging ? 'none' : 'top 0.2s, left 0.2s',
      }}
      onPointerDown={handlePointerDown}
    >
      <MessageNode node={{ ...node, isSelected: selectedNodeId === node.id }} />
    </div>
  )
}
```

#### Drag Behavior

| Action | Result |
|--------|--------|
| Click (< 5px movement) | Select node or finish connection |
| Drag (> 5px movement) | Move node position |
| Release after drag | Update position in store |

---

### 4.6 ConnectionLine.jsx

**File:** `frontend/src/pages/newWorkflows/components/ConnectionLine.jsx`  
**Lines:** 61  
**Purpose:** Renders SVG bezier curve connections between nodes.

#### Complete Source Code

```jsx
import React from "react";
import { getBezierPath } from "reactflow";
import { useSelectionStore } from '@/store/workflow';

export default React.memo(function ConnectionLine({ action, nodes }) {
  const { selectAction, selectedActionId } = useSelectionStore();
  
  const sourceId = action.from || action.from_message_id;
  const targetId = action.to || action.to_message_id;
  const sourceNode = nodes.find((node) => node.id === sourceId);
  const targetNode = nodes.find((node) => node.id === targetId);

  if (!sourceNode || !targetNode) return null;

  const sourceWidth = 256;
  const sourceHeight = 120;
  const targetHeight = 120;

  const sourcePosition = {
    x: sourceNode.position.x + sourceWidth,
    y: sourceNode.position.y + sourceHeight / 2,
  };
  const targetPosition = {
    x: targetNode.position.x,
    y: targetNode.position.y + targetHeight / 2,
  };

  const [edgePath] = getBezierPath({
    sourceX: sourcePosition.x,
    sourceY: sourcePosition.y,
    sourcePosition: 'right',
    targetX: targetPosition.x,
    targetY: targetPosition.y,
    targetPosition: 'left',
  });

  const isSelected = selectedActionId === action.id;

  return (
    <g
      onClick={() => selectAction(action.id)}
      style={{ cursor: 'pointer' }}
    >
      <path
        id={action.id}
        d={edgePath}
        fill="none"
        stroke={isSelected ? '#ef4444' : '#3b82f6'}
        strokeWidth={isSelected ? 3 : 2}
        markerEnd="url(#arrowhead)"
        className="transition-all duration-150"
      />
      <path
        d={edgePath}
        fill="none"
        stroke="transparent"
        strokeWidth={10}
      />
    </g>
  );
});
```

#### Connection Styling

| State | Stroke Color | Stroke Width |
|-------|--------------|--------------|
| Normal | `#3b82f6` (blue) | 2px |
| Selected | `#ef4444` (red) | 3px |

---

### 4.7 TriggerNode.jsx

**File:** `frontend/src/pages/newWorkflows/components/TriggerNode.jsx`  
**Lines:** 99  
**Purpose:** Visual representation of workflow triggers on the canvas.

#### Complete Source Code

```jsx
import React, { useMemo } from 'react'
import { Clock, Zap, Tag } from 'lucide-react'

/**
 * Trigger Node Component
 * Displays workflow triggers on canvas with visual distinction
 */
const TriggerNode = ({ trigger, position, timestamp }) => {
  const getTriggerIcon = () => {
    switch (trigger.type) {
      case 'literal':
        return <Tag className="w-4 h-4" />
      case 'starts_with':
      case 'ends_with':
      case 'contains':
        return <Zap className="w-4 h-4" />
      case 'event':
        return <Clock className="w-4 h-4" />
      default:
        return <Tag className="w-4 h-4" />
    }
  }

  const getTriggerLabel = () => {
    const labels = {
      literal: 'Exact',
      starts_with: 'Starts',
      ends_with: 'Ends',
      contains: 'Contains',
      event: 'Event'
    }
    return labels[trigger.type] || trigger.type
  }

  const formattedTime = useMemo(() => {
    if (!timestamp) return 'Just now'
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }, [timestamp])

  return (
    <div
      className="trigger-node bg-gradient-to-br from-purple-50 to-indigo-100 border-2 border-purple-300 rounded-xl shadow-[0_2px_8px_rgba(139,92,246,0.15)] hover:shadow-[0_4px_12px_rgba(139,92,246,0.25)] transition-all duration-200 overflow-hidden"
      style={{
        position: 'absolute',
        left: position?.x || 0,
        top: position?.y || 0,
        width: '180px',
      }}
    >
      {/* Header */}
      <div className="px-3 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center gap-2">
        <div className="flex items-center justify-center w-6 h-6 bg-white/20 backdrop-blur-sm rounded-lg">
          <Zap className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-xs font-bold text-white uppercase tracking-wide">
          Trigger
        </span>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        {/* Type Badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-5 h-5 bg-purple-100 rounded">
            {getTriggerIcon()}
          </div>
          <span className="text-[10px] font-semibold text-purple-700 uppercase tracking-wider">
            {getTriggerLabel()}
          </span>
        </div>

        {/* Trigger Value */}
        <div className="bg-white rounded-lg p-2 border border-purple-100">
          <p className="text-sm font-medium text-gray-800 truncate" title={trigger.value}>
            {trigger.value}
          </p>
        </div>

        {/* Timestamp */}
        <div className="flex items-center gap-1.5 text-[10px] text-purple-600">
          <Clock className="w-3 h-3" />
          <span>{formattedTime}</span>
        </div>
      </div>

      {/* Connection Point */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-purple-500 border-2 border-white rounded-full shadow-md"
        style={{ zIndex: 10 }}
      />
    </div>
  )
}

export default React.memo(TriggerNode)
```

#### Trigger Types

| Type | Icon | Label | Description |
|------|------|-------|-------------|
| `literal` | Tag | Exact | Exact text match |
| `starts_with` | Zap | Starts | Message starts with value |
| `ends_with` | Zap | Ends | Message ends with value |
| `contains` | Zap | Contains | Message contains value |
| `event` | Clock | Event | System event trigger |

---

### 4.8 LayoutControls.jsx

**File:** `frontend/src/pages/newWorkflows/components/LayoutControls.jsx`  
**Lines:** 122  
**Purpose:** Dropdown menu for auto-layout direction selection.

#### Complete Source Code
si

## 5. Properties Panel Components

### 5.1 PropertiesPanel.jsx

**File:** `frontend/src/pages/newWorkflows/components/PropertiesPanel.jsx`  
**Lines:** 33  
**Purpose:** Container component for the right sidebar that switches between node properties and workflow settings.

#### Complete Source Code

```jsx
// components/PropertiesPanel/PropertiesPanel.jsx (updated)

import React, { useCallback } from 'react'
import { useNodeStore, useSelectionStore } from '@/store/workflow'
import { ScrollArea } from '@/components/ui/scroll-area'
import MessageNodeProperties from './PropertiesPanel/MessageNodeProperties'
import { WorkflowPropertiesSection } from './PropertiesPanel/WorkflowProperties'

export default function PropertiesPanel() {
  const { removeNode } = useNodeStore()
  const {selectedNode} = useSelectionStore()

  const handleDeleteNode = useCallback(() => {
    if (selectedNode && window.confirm(`Delete "${selectedNode.type}" node?`)) {
      removeNode(selectedNode.id)
    }
  }, [selectedNode, removeNode])

  return (
    <div name="propertiesPanel" className="w-96 h-full">
      <ScrollArea className="h-full bg-white border-l border-gray-200 shadow-lg">
        <div className="py-2 px-4 h-full flex flex-col">
          {selectedNode ? (
            <MessageNodeProperties node={selectedNode} onDelete={handleDeleteNode} />
          ) : (
            <WorkflowPropertiesSection />
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
```

#### Component Logic

| Condition | Rendered Component |
|-----------|-------------------|
| Node selected | `MessageNodeProperties` - Edit node properties |
| No selection | `WorkflowPropertiesSection` - Edit workflow metadata |

---

### 5.2 MessageNodeProperties.jsx

**File:** `frontend/src/pages/newWorkflows/components/PropertiesPanel/MessageNodeProperties.jsx`  
**Lines:** 459  
**Purpose:** Complete property editor for message nodes with tabs for properties, actions, and preview.

#### Key Imports

```jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useNodeStore } from '@/store/workflow'
import { WhatsAppMessageSchema, TYPE_ENUM } from '@/types/messageType'
import { ActionTabPanel } from './ActionsSection'
import ValidationBadge from './ValidationBadge'
import MessagePreview from './MessagePreview'
import { useDebounce } from '@/hooks/useDebounce'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
```

#### Component Props

| Prop | Type | Description |
|------|------|-------------|
| `node` | Object | The node object to edit |
| `onDelete` | Function | Callback when delete button is clicked |

#### Core Logic

```jsx
const MessageNodeProperties = ({ node, onDelete }) => {
  const {updateNode , validationErrors} = useNodeStore()
  const [localNode, setLocalNode] = useState(node)

  useEffect(() => {
    setLocalNode(node)
  }, [node])

  const handleUpdate = useCallback(
    (updates) => {
      const updatedNode = { ...node, ...updates, updated_at: new Date().toISOString() }
      setLocalNode(updatedNode)
      // Update global store immediately for validation and save
      updateNode(node.id, updates)
    },
    [node, updateNode]
  )

  const errors = useMemo(() => validationErrors[node.id] || [], [validationErrors, node.id])
  const fieldErrors = useMemo(() => {
    return errors.reduce((acc, err) => {
      acc[err.path.join('.')] = err.message
      return acc
    }, {})
  }, [errors])

  const isInteractive = useMemo(() => localNode.type === 'interactive', [localNode.type])
```

#### Tab Structure

| Tab | Content | Enabled |
|-----|---------|---------|
| **Properties** | Type, Header, Body, Footer, Extras | Always |
| **Actions** | Button/List management | Only for interactive type |
| **Preview** | WhatsApp message preview | Always |

#### Field Sections

**Type Section:**
- Message Type (disabled - set at creation)
- Sub-Type (reply/list/cta) - only for interactive

**Header Section (for image/video/document/interactive):**
- Header Type selector
- Header Data (URL or text)

**Body Section:**
- Body text (textarea, max 4096 for text, 1024 for others)
- Menu Button Label (list subtype only)
- Footer text (optional, max 60 chars)

**Extras Section (type-specific):**
- Image/Video/Document: Preview checkbox
- Document: Filename
- Location: Latitude, Longitude
- Contact: Contact Name, Phone Number

---

### 5.3 ActionsSection.jsx

**File:** `frontend/src/pages/newWorkflows/components/PropertiesPanel/ActionsSection.jsx`  
**Lines:** 205  
**Purpose:** Accordion-based UI for managing interactive button/list actions.

#### Complete Source Code

```jsx
import React, { useCallback } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { useNodeStore } from '@/store/workflow'
import { useAction } from '@/store/hooks/useAction'
import { getMaxActionsForSubtype } from '@/types/formSchema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trash2, AlertCircle, BadgeCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export const ActionTabPanel = ({ nodeId, subtype }) => {
  const { getActionsForNode, addAction, updateAction, removeAction } = useAction(nodeId)
  const { nodes } = useNodeStore()

  const nodeActions = getActionsForNode(nodeId)
  const maxActions = getMaxActionsForSubtype(subtype)
  const canAddAction = nodeActions.length < maxActions

  const handleAddAction = useCallback(() => {
    if (canAddAction) {
      addAction(nodeId, subtype)
    }
  }, [nodeId, subtype, canAddAction, addAction])

  const handleUpdateAction = useCallback(
    (actionId, field, value) => {
      updateAction(actionId, { [field]: value })
    },
    [updateAction]
  )

  const handleRemoveAction = useCallback(
    (actionId) => {
      removeAction(actionId)
    },
    [removeAction]
  )
  
  const getConnectedNodeInfo = (toNodeId) => {
    if (!toNodeId) return { connected: false, type: null }
    const node = nodes.find((n) => n.id === toNodeId)
    return { connected: !!node, type: node?.type }
  }

  // ... render logic with Accordion
}
```

#### Action Limits by Subtype

| Subtype | Max Actions | Description |
|---------|-------------|-------------|
| `reply` | 3 | Quick reply buttons |
| `list` | 10 | List menu items |
| `cta` | 2 | Call-to-action buttons |

#### Action Fields

| Field | Subtype | Max Length | Description |
|-------|---------|------------|-------------|
| `text` | All | 20 chars | Button/row label |
| `description` | list | 72 chars | Row description |
| `delay_seconds` | reply, list | 0-300 | Delay before next message |
| `extra_data.url` | cta | - | Website URL |

---

### 5.4 MessagePreview.jsx

**File:** `frontend/src/pages/newWorkflows/components/PropertiesPanel/MessagePreview.jsx`  
**Lines:** 198  
**Purpose:** Renders a realistic WhatsApp message bubble preview.

#### Complete Source Code

```jsx
import React from 'react'
import { useActionStore } from '@/store/workflow'
import { 
  FileText, 
  Image as ImageIcon, 
  Video, 
  MapPin, 
  User, 
  ExternalLink, 
  List as ListIcon, 
  Play,
  CheckCheck
} from 'lucide-react'
import { cn } from '@/lib/utils'

const MessagePreview = ({ node }) => {
  const allActions = useActionStore(state => state.actions)
  
  const actions = React.useMemo(() => 
    allActions.filter((a) => a.from_message_id === node.id || a.from === node.id),
  [allActions, node.id])
  
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const renderHeader = () => {
    if (!node.header_type || node.header_type === 'none') return null

    const getUrl = () => {
       if (typeof node.header_data === 'string') return node.header_data
       return node.header_data?.link || ''
    }
    const url = getUrl()

    switch (node.header_type) {
      case 'text':
        return (
          <div className="font-bold text-sm text-gray-900 mb-1 leading-tight">
            {url || 'Header Text'}
          </div>
        )
      case 'image':
        return (
          <div className="mb-2 rounded-lg overflow-hidden bg-gray-100 relative aspect-video flex items-center justify-center">
            {url ? (
              <img src={url} alt="Header" className="w-full h-full object-cover" />
            ) : (
               <ImageIcon className="w-8 h-8 text-gray-400" />
            )}
          </div>
        )
      case 'video':
        return (
          <div className="mb-2 rounded-lg overflow-hidden bg-gray-900 relative aspect-video flex items-center justify-center">
             <Video className="w-8 h-8 text-gray-500" />
             <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center backdrop-blur-sm">
                    <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                </div>
             </div>
          </div>
        )
      case 'document':
        return (
           <div className="mb-2 p-3 rounded-lg bg-gray-50 border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                 <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1 overflow-hidden">
                 <p className="text-sm font-medium text-gray-700 truncate">
                    {node.extra_meta?.filename || 'Document.pdf'}
                 </p>
                 <p className="text-[10px] text-gray-500 uppercase">PDF - 1.2 MB</p>
              </div>
           </div>
        )
      default:
        return null
    }
  }

  const renderButtons = () => {
    if (node.type !== 'interactive') return null

    if (node.subtype === 'reply' || node.subtype === 'quick_reply') {
       return (
         <div className="flex flex-col gap-2 mt-2">
            {actions.map((action, i) => (
               <div key={i} className="bg-white hover:bg-gray-50 text-[#00a884] text-center py-2.5 px-4 rounded-lg shadow-sm border border-gray-100 text-sm font-medium cursor-pointer transition-colors">
                  {action.text || 'Button ' + (i+1)}
               </div>
            ))}
         </div>
       )
    }

    if (node.subtype === 'cta' || node.subtype === 'cta_url') {
        const action = actions[0]
        return (
            <div className="flex flex-col gap-2 mt-2">
                <div className="bg-white flex items-center justify-center gap-2 text-[#00a884] py-2.5 px-4 rounded-lg shadow-sm border border-gray-100 text-sm font-medium cursor-pointer">
                    <ExternalLink className="w-4 h-4" />
                    {action?.text || 'Visit Website'}
                </div>
            </div>
        )
    }

    if (node.subtype === 'list') {
        return (
            <div className="flex flex-col gap-2 mt-2">
                 <div className="bg-white flex items-center justify-between text-[#00a884] py-2.5 px-4 rounded-lg shadow-sm border border-gray-100 text-sm font-medium cursor-pointer">
                    <span>{node.extra_meta?.button_text || 'Menu'}</span>
                    <ListIcon className="w-4 h-4" />
                </div>
            </div>
        )
    }
  }

  return (
    <div className="h-full w-full bg-[#efeae2] p-4 rounded-md overflow-y-auto" style={{
        backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
        backgroundRepeat: 'repeat',
        backgroundSize: '400px'
    }}>
      {/* Message bubble with WhatsApp styling */}
      <div className="flex flex-col max-w-[300px] mx-auto">
        <div className="bg-white rounded-lg p-1 shadow-sm relative rounded-tl-none">
           <div className="absolute top-0 -left-2 w-0 h-0 border-[8px] border-transparent border-t-white border-r-white"></div>
           <div className="p-2 pb-1">
              {renderHeader()}
              <div className="text-gray-900 text-[14.2px] leading-[19px] whitespace-pre-wrap break-words">
                 {node.body_data || <span className="text-gray-400 italic">No message body</span>}
              </div>
              {node.footer_data && (
                  <div className="text-[11px] text-gray-500 mt-1.5 leading-tight opacity-80">
                      {node.footer_data}
                  </div>
              )}
              <div className="flex justify-end items-center gap-1 mt-1 -mb-1">
                  <span className="text-[11px] text-gray-400 min-w-[45px] text-right">
                      {currentTime}
                  </span>
              </div>
           </div>
        </div>
        {renderButtons()}
      </div>
      
      <div className="mt-8 text-center">
         <p className="text-xs text-black/40 bg-white/50 inline-block px-2 py-1 rounded-full backdrop-blur-sm">
            End-user Preview
         </p>
      </div>
    </div>
  )
}

export default MessagePreview
```

#### Preview Features

- WhatsApp chat background pattern
- Message bubble with proper styling
- Header rendering (text/image/video/document)
- Body text with proper line height
- Footer with muted styling
- Timestamp display
- Interactive buttons based on subtype

---

### 5.5 WorkflowProperties.jsx

**File:** `frontend/src/pages/newWorkflows/components/PropertiesPanel/WorkflowProperties.jsx`  
**Lines:** 220  
**Purpose:** Manages workflow metadata, triggers, and displays workflow statistics.

#### Complete Source Code

```jsx
import React, { useState, useEffect, useCallback } from 'react'
import { useActionStore, useMetadataStore, useNodeStore} from '@/store/workflow'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { SmartSelect } from '@/components/smartSelect'
import {
  Globe,
  Plus,
  X,
  MessageSquare,
  GitBranch,
  AlertTriangle,
  Unlink,
  Command,
  Trash2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export const WorkflowPropertiesSection = () => {
  const {metadata , setMetadata} = useMetadataStore();
  const {nodes} = useNodeStore();
  const {actions} = useActionStore();
  const [localMeta, setLocalMeta] = useState(metadata)
  const [newTrigger, setNewTrigger] = useState('')
  const [newTriggerType, setNewTriggerType] = useState('literal')

  useEffect(() => {
    setLocalMeta(metadata)
  }, [metadata])

  const handleChange = useCallback(
    (field, value) => {
      const updated = { ...localMeta, [field]: value }
      setLocalMeta(updated)
      setMetadata(updated)
    },
    [localMeta, setMetadata]
  )

  const handleAddTrigger = () => {
    const trimmed = newTrigger.trim()
    if (!trimmed) return
    const updatedTriggers = [...(localMeta.triggers || []), { type: newTriggerType, value: trimmed }]
    handleChange('triggers', updatedTriggers)
    setNewTrigger('')
  }

  const handleRemoveTrigger = (index) => {
    const updatedTriggers = (localMeta.triggers || []).filter((_, i) => i !== index)
    handleChange('triggers', updatedTriggers)
  }

  const languageOptions = [
    { label: 'English', value: 'en' },
    { label: 'Hindi', value: 'hi' },
    { label: 'Marathi', value: 'mr' },
  ]

  // ... render with sections for Language, Description, Triggers, Stats
}

// Small stat box component
const StatBox = ({ icon, label, value, color }) => (
  <div className="rounded-xl border p-3 flex flex-col gap-1 bg-muted/30 hover:bg-muted/50 transition">
    <div className={cn('flex items-center gap-1 text-sm font-medium', color)}>
      {icon}
      {label}
    </div>
    <div className="text-lg font-semibold">{value}</div>
  </div>
)
```

#### Workflow Metadata Fields

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Workflow name |
| `description` | string | Workflow description |
| `language` | enum | en, hi, mr |
| `triggers` | array | List of trigger conditions |

#### Trigger Configuration

| Type | Description | Example |
|------|-------------|---------|
| `literal` | Exact match | "hello" |
| `starts_with` | Prefix match | "hi" matches "hi there" |
| `ends_with` | Suffix match | "bye" matches "goodbye" |
| `contains` | Substring match | "help" matches "I need help" |
| `event` | System event | "user_joined" |

#### Stats Grid

| Stat | Icon | Color | Calculation |
|------|------|-------|-------------|
| Messages | MessageSquare | Blue | `nodes.length` |
| Actions | GitBranch | Pink | `actions.length` |
| Errors | AlertTriangle | Red | Count of invalid nodes |
| Unlinked | Unlink | Yellow | Nodes with no connections |

---

### 5.6 ValidationBadge.jsx

**File:** `frontend/src/pages/newWorkflows/components/PropertiesPanel/ValidationBadge.jsx`  
**Lines:** 24  
**Purpose:** Simple badge showing valid/invalid status with icons.

#### Complete Source Code

```jsx
import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

const ValidationBadge = ({ errors }) => {
  const hasErrors = errors && errors.length > 0;

  if (hasErrors) {
    return (
      <div className="flex items-center gap-1 px-2 py-1 bg-red-50 border border-red-200 rounded-full">
        <AlertCircle className="w-3.5 h-3.5 text-red-600" />
        <span className="text-xs font-medium text-red-600">Invalid</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 px-2 py-1 bg-green-50 border border-green-200 rounded-full">
      <CheckCircle className="w-3.5 h-3.5 text-green-600" />
      <span className="text-xs font-medium text-green-600">Valid</span>
    </div>
  );
};

export default ValidationBadge;
```

#### Badge States

| State | Background | Border | Icon | Text |
|-------|------------|--------|------|------|
| Valid | `bg-green-50` | `border-green-200` | CheckCircle (green) | "Valid" |
| Invalid | `bg-red-50` | `border-red-200` | AlertCircle (red) | "Invalid" |

---

## 6. State Management - Zustand Stores

### 6.1 Store Architecture

The NewWorkflows component uses a modular Zustand store architecture with 6 specialized stores:

```
store/workflow/
+-- index.js          # Exports + helper functions
+-- nodeStore.js      # Node CRUD, validation, positions
+-- actionStore.js    # Action/connection management
+-- canvasStore.js    # Zoom, pan, viewport state
+-- selectionStore.js # Selected node/action tracking
+-- metadataStore.js  # Workflow name, triggers, language
+-- layoutStore.js    # Auto-layout algorithm
+-- constants.js      # Initial values and enums
```

#### Store Communication Pattern

```mermaid
graph LR
    A[nodeStore] <--> B[actionStore]
    A --> C[validationErrors]
    B --> D[connections]
    E[selectionStore] --> A
    E --> B
    F[metadataStore] --> G[triggers]
    H[canvasStore] --> I[zoom/pan]
    J[layoutStore] --> A
```

---

### 6.2 nodeStore.js

**File:** `frontend/src/store/workflow/nodeStore.js`  
**Lines:** 160  
**Purpose:** Manages workflow nodes including CRUD operations, validation, and positioning.

#### Complete Source Code

```javascript
import { create } from 'zustand'
import { produce } from 'immer'
import { calculateNodeDimensions } from '@/utils/layout/dimensions'
import { findFreePosition } from '@/utils/layout/collision'
import { calculateCanvasCenter, resolveNodePosition } from '@/utils/layout/positioning'
import { createNodeDefault } from '@/utils/serialization/workflowData'
import { validateNode } from '@/utils/validation/nodeSchema'
import { useActionStore } from './actionStore'

export const useNodeStore = create((set, get) => ({
  // State
  nodes: [],
  validationErrors: {},

  // Selectors
  getNodeById: (id) => {
    const node = get().nodes.find((n) => n.id === id)
    if (node && !node._dimensions) {
      node._dimensions = calculateNodeDimensions(node)
    }
    return node || null
  },

  // Actions
  syncNodeActions: (nodeId, actions) =>
    set(
      produce((draft) => {
        const node = draft.nodes.find((n) => n.id === nodeId)
        if (node) {
          node._actions = actions
          node._dimensions = calculateNodeDimensions(node)
        }
      })
    ),

  addNode: (type, canvasSettings = null) => {
    const node = createNodeDefault(type)
    node._actions = []
    const center = calculateCanvasCenter({
      pan: canvasSettings?.pan || { x: 0, y: 0 },
      zoom: canvasSettings?.zoom || 1,
      viewport: canvasSettings?.viewport || { width: 800, height: 600 },
    })

    node.position = findFreePosition(
      center,
      {
        w: node._dimensions.width,
        h: node._dimensions.height,
      },
      get().nodes
    )

    set(
      produce((draft) => {
        draft.nodes.push(node)
      })
    )

    return node.id
  },

  updateNode: async (id, updates) => {
    set(
      produce((draft) => {
        const node = draft.nodes.find((n) => n.id === id)
        if (node) {
          Object.assign(node, updates)
          node.updated_at = new Date().toISOString()
          
          if (
              updates.type || 
              updates.header_type || 
              updates.body_data || 
              updates.footer_data || 
              updates.header_data ||
              updates._actions
            ) {
            node._dimensions = calculateNodeDimensions(node)
          }
        }
      })
    )

    get().revalidateNode(id)
  },

  revalidateNode: async (id) => {
      const node = get().getNodeById(id)
      if (!node) return

      const actions = useActionStore.getState().getActionsForNode(id)
      const validationResult = await validateNode(node, actions)
      
      set(
        produce((draft) => {
          const n = draft.nodes.find((n) => n.id === id)
          if (n) {
            n.status = validationResult.status
            n.validation_details = validationResult.validationDetails
            n._actions = actions
            n._dimensions = calculateNodeDimensions(n)
          }
          draft.validationErrors[id] = validationResult.validationDetails
        })
      )
  },

  removeNode: (id) => {
    useActionStore.getState().cleanupActionsForNode(id)

    set(
      produce((draft) => {
        draft.nodes = draft.nodes.filter((n) => n.id !== id)
        delete draft.validationErrors[id]
      })
    )
  },

  updateNodePosition: (id, position) => {
    set(
      produce((draft) => {
        const node = draft.nodes.find((n) => n.id === id)
        if (node) {
          const size = { w: node._dimensions.width, h: node._dimensions.height }
          node.position = resolveNodePosition(position, id, size, draft.nodes)
        }
      })
    )
  },

  setNodes: (nodes) =>
    set(
      produce((draft) => {
        draft.nodes = nodes.map((node) => ({
          ...node,
          _dimensions: calculateNodeDimensions(node),
        }))
        draft.validationErrors = {}
      })
    ),

  resetNodes: () =>
    set(
      produce((draft) => {
        draft.nodes = []
        draft.validationErrors = {}
      })
    ),
}))
```

#### Store API Reference

| Method | Parameters | Returns | Description |
|--------|------------|---------|-------------|
| `getNodeById` | id: string | Node or null | Get node by ID with dimensions |
| `syncNodeActions` | nodeId, actions | void | Sync actions to node |
| `addNode` | type, canvasSettings | nodeId | Create new node |
| `updateNode` | id, updates | void | Update node properties |
| `revalidateNode` | id | void | Re-run validation |
| `removeNode` | id | void | Delete node and cleanup |
| `updateNodePosition` | id, position | void | Move node with collision detection |
| `setNodes` | nodes[] | void | Bulk set nodes |
| `resetNodes` | - | void | Clear all nodes |

---

### 6.3 actionStore.js

**File:** `frontend/src/store/workflow/actionStore.js`  
**Lines:** 191  
**Purpose:** Manages workflow actions (connections between nodes) and connection creation.

#### Complete Source Code

```javascript
import { create } from 'zustand'
import { produce } from 'immer'
import { createDefaultAction } from '@/utils/serialization/workflowData'
import { useNodeStore } from './nodeStore'

export const useActionStore = create((set, get) => ({
  // State
  actions: [],
  connectingFrom: null,  // { nodeId, actionId }
  lastConnectionError: null,

  // Selectors
  getActionsForNode: (nodeId) =>
    get().actions.filter(
      (a) => a.from_message_id === nodeId || a.from === nodeId
    ),

  getActionById: (id) => get().actions.find((a) => a.id === id) || null,

  // Connection Creation Flow
  startConnection: (nodeId, actionId) => {
     set({ connectingFrom: { nodeId, actionId }, lastConnectionError: null })
  },

  finishConnection: (toNodeId) => {
    const { connectingFrom, actions } = get()
    if (!connectingFrom) return

    const { nodeId: fromNodeId, actionId } = connectingFrom

    // Prevent self-connection
    if (fromNodeId === toNodeId) {
      set({
        lastConnectionError: { message: 'Cannot connect a node to itself.' },
        connectingFrom: null,
      })
      return
    }

    // Check if action already connected
    const actionToUpdate = actions.find((a) => a.id === actionId)
    if (actionToUpdate && actionToUpdate.to) {
      set({
        lastConnectionError: { message: 'This action is already connected.' },
        connectingFrom: null,
      })
      return
    }
    
    // Check for duplicate connection
    const duplicateExists = actions.some(
      (a) =>
        a.id !== actionId &&
        (a.from_message_id === fromNodeId || a.from === fromNodeId) &&
        (a.to_message_id === toNodeId || a.to === toNodeId)
    )

    if (duplicateExists) {
      set({
        lastConnectionError: { message: 'A connection to this node already exists.' },
        connectingFrom: null,
      })
      return
    }

    set(
      produce((draft) => {
        const action = draft.actions.find((a) => a.id === actionId)
        if (action) {
          action.to = toNodeId
          action.to_message_id = toNodeId
        }
        draft.connectingFrom = null
        draft.lastConnectionError = null
      })
    )

    // Revalidate both nodes
    useNodeStore.getState().revalidateNode(fromNodeId)
    useNodeStore.getState().revalidateNode(toNodeId)
  },

  cancelConnection: () => set({ connectingFrom: null }),

  clearLastConnectionError: () => set({ lastConnectionError: null }),

  // CRUD Actions
  addAction: (fromNodeId, subtype = 'reply') => {
    const action = createDefaultAction(fromNodeId, subtype)
    set(produce((draft) => {
      draft.actions.push(action)
    }))

    useNodeStore.getState().syncNodeActions(
      fromNodeId,
      get().getActionsForNode(fromNodeId)
    )
    useNodeStore.getState().revalidateNode(fromNodeId)

    return action.id
  },

  updateAction: (id, updates) =>
    set(
      produce((draft) => {
        const action = draft.actions.find((a) => a.id === id)
        if (action) {
          Object.assign(action, updates, { updated_at: new Date().toISOString() })
        }
      })
    ),

  removeAction: (id) => {
    const action = get().getActionById(id)
    const fromNodeId = action?.from_message_id || action?.from
    const toNodeId = action?.to_message_id || action?.to

    set(
      produce((draft) => {
        draft.actions = draft.actions.filter((a) => a.id !== id)
      })
    )

    if (fromNodeId) {
      useNodeStore.getState().syncNodeActions(
        fromNodeId,
        get().getActionsForNode(fromNodeId)
      )
      useNodeStore.getState().revalidateNode(fromNodeId)
    }
    if (toNodeId) {
      useNodeStore.getState().revalidateNode(toNodeId)
    }
  },

  cleanupActionsForNode: (nodeId) =>
    set(
      produce((draft) => {
        draft.actions = draft.actions.filter(
          (a) =>
            a.from_message_id !== nodeId &&
            a.from !== nodeId &&
            a.to_message_id !== nodeId &&
            a.to !== nodeId
        )
      })
    ),

  setActions: (actions) => set({ actions }),

  resetActions: () => set({ actions: [], connectingFrom: null, lastConnectionError: null }),
}))
```

#### Connection Flow

```mermaid
sequenceDiagram
    participant User
    participant MessageNode
    participant ActionStore
    participant NodeStore

    User->>MessageNode: Click action button
    MessageNode->>ActionStore: startConnection(nodeId, actionId)
    Note right of ActionStore: connectingFrom = {nodeId, actionId}
    
    User->>MessageNode: Click target node
    MessageNode->>ActionStore: finishConnection(toNodeId)
    ActionStore->>ActionStore: Validate connection
    ActionStore->>ActionStore: Update action.to
    ActionStore->>NodeStore: revalidateNode(fromId)
    ActionStore->>NodeStore: revalidateNode(toId)
```

---

### 6.4 canvasStore.js

**File:** `frontend/src/store/workflow/canvasStore.js`  
**Lines:** 51  
**Purpose:** Manages canvas zoom, pan, and viewport state.

#### Complete Source Code

```javascript
import { create } from 'zustand'

const MIN_ZOOM = 0.2
const MAX_ZOOM = 3
const ZOOM_STEP = 0.15

export const useCanvasStore = create((set, get) => ({
  // State
  pan: { x: 0, y: 0 },
  zoom: 1,
  viewport: { width: 0, height: 0 },
  panMode: false,

  // Actions
  setPan: (pan) => set({ pan }),

  setZoom: (zoom) =>
    set({ zoom: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom)) }),

  setViewport: (viewport) => set({ viewport }),

  setPanMode: (panMode) => set({ panMode }),

  zoomIn: () =>
    set((state) => ({
      zoom: Math.min(MAX_ZOOM, state.zoom + ZOOM_STEP),
    })),

  zoomOut: () =>
    set((state) => ({
      zoom: Math.max(MIN_ZOOM, state.zoom - ZOOM_STEP),
    })),

  zoomReset: () => set({ zoom: 1 }),

  zoomToPoint: (delta, point) => {
    const { zoom, pan } = get()
    const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom + delta * 0.01))
    const scale = newZoom / zoom
    const newPan = {
      x: point.x - (point.x - pan.x) * scale,
      y: point.y - (point.y - pan.y) * scale,
    }
    set({ zoom: newZoom, pan: newPan })
  },

  getZoomPercentage: () => Math.round(get().zoom * 100),

  resetCanvas: () => set({ pan: { x: 0, y: 0 }, zoom: 1 }),
}))
```

#### Canvas Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `MIN_ZOOM` | 0.2 | Minimum zoom (20%) |
| `MAX_ZOOM` | 3 | Maximum zoom (300%) |
| `ZOOM_STEP` | 0.15 | Zoom increment for buttons |

---

### 6.5 selectionStore.js

**File:** `frontend/src/store/workflow/selectionStore.js`  
**Lines:** 41  
**Purpose:** Tracks currently selected node or action.

#### Complete Source Code

```javascript
import { create } from 'zustand'

export const useSelectionStore = create((set, get) => ({
  // State
  selectedNodeId: null,
  selectedNode: null,
  selectedActionId: null,

  // Actions
  selectNode: (nodeId, nodeData = null) =>
    set({
      selectedNodeId: nodeId,
      selectedNode: nodeData,
      selectedActionId: null,
    }),

  selectAction: (actionId) =>
    set({
      selectedNodeId: null,
      selectedNode: null,
      selectedActionId: actionId,
    }),

  clearSelection: () =>
    set({
      selectedNodeId: null,
      selectedNode: null,
      selectedActionId: null,
    }),

  // Selectors
  isNodeSelected: (nodeId) => get().selectedNodeId === nodeId,
  isActionSelected: (actionId) => get().selectedActionId === actionId,

  updateSelectedNode: (updates) =>
    set((state) => ({
      selectedNode: state.selectedNode
        ? { ...state.selectedNode, ...updates }
        : null,
    })),
}))
```

---

### 6.6 metadataStore.js

**File:** `frontend/src/store/workflow/metadataStore.js`  
**Lines:** 37  
**Purpose:** Stores workflow metadata including name, description, triggers.

#### Complete Source Code

```javascript
import { create } from 'zustand'
import { produce } from 'immer'
import { INITIAL_METADATA } from './constants'

export const useMetadataStore = create((set, get) => ({
  // State
  metadata: { ...INITIAL_METADATA },

  // Actions
  setMetadata: (updates) =>
    set(
      produce((draft) => {
        Object.assign(draft.metadata, updates, {
          updated_at: new Date().toISOString(),
        })
      })
    ),

  resetMetadata: () =>
    set({
      metadata: { ...INITIAL_METADATA, created_at: new Date().toISOString() },
    }),

  // Trigger helpers
  addTrigger: (trigger) =>
    set(
      produce((draft) => {
        draft.metadata.triggers = [...(draft.metadata.triggers || []), trigger]
      })
    ),

  removeTrigger: (index) =>
    set(
      produce((draft) => {
        draft.metadata.triggers.splice(index, 1)
      })
    ),
}))
```

---

### 6.7 layoutStore.js

**File:** `frontend/src/store/workflow/layoutStore.js`  
**Lines:** 202  
**Purpose:** Auto-layout algorithm for arranging nodes.

#### Direction Constants

```javascript
export const LAYOUT_DIRECTION = {
  LEFT_TO_RIGHT: 'LR',
  RIGHT_TO_LEFT: 'RL',
  TOP_TO_BOTTOM: 'TB',
  BOTTOM_TO_TOP: 'BT',
}
```

#### Core Layout Algorithm

```javascript
import { create } from 'zustand'
import { getSizeFromNode } from '@/utils/layout/dimensions'

export const useLayoutStore = create((set, get) => ({
  // State
  direction: LAYOUT_DIRECTION.LEFT_TO_RIGHT,
  isLayouting: false,
  layoutProgress: 0,
  nodeSeparation: { horizontal: 150, vertical: 80 },

  // Actions
  setDirection: (direction) => set({ direction }),

  autoLayout: async (nodes, actions, direction = null) => {
    set({ isLayouting: true, layoutProgress: 0 })

    const layoutDir = direction || get().direction
    const { horizontal: hSep, vertical: vSep } = get().nodeSeparation

    // Build adjacency list
    const adjacency = new Map()
    nodes.forEach((n) => adjacency.set(n.id, []))

    actions.forEach((action) => {
      const fromId = action.from_message_id || action.from
      const toId = action.to_message_id || action.to
      if (fromId && toId && adjacency.has(fromId)) {
        adjacency.get(fromId).push(toId)
      }
    })

    // Find root nodes (no incoming edges)
    const hasIncoming = new Set(actions.map((a) => a.to || a.to_message_id).filter(Boolean))
    const roots = nodes.filter((n) => !hasIncoming.has(n.id))

    // BFS level assignment
    const levels = new Map()
    const visited = new Set()
    let queue = roots.map((r) => ({ id: r.id, level: 0 }))

    while (queue.length > 0) {
      const { id, level } = queue.shift()
      if (visited.has(id)) continue
      visited.add(id)
      levels.set(id, level)

      const children = adjacency.get(id) || []
      children.forEach((childId) => {
        if (!visited.has(childId)) {
          queue.push({ id: childId, level: level + 1 })
        }
      })

      set({ layoutProgress: Math.round((visited.size / nodes.length) * 100) })
    }

    // Handle orphan nodes
    nodes.forEach((n) => {
      if (!levels.has(n.id)) {
        levels.set(n.id, 0)
      }
    })

    // Group nodes by level
    const levelGroups = new Map()
    levels.forEach((level, nodeId) => {
      if (!levelGroups.has(level)) levelGroups.set(level, [])
      levelGroups.get(level).push(nodeId)
    })

    // Calculate positions
    const positions = new Map()
    const isHorizontal = layoutDir === 'LR' || layoutDir === 'RL'
    const isReversed = layoutDir === 'RL' || layoutDir === 'BT'

    let primaryOffset = 0
    const sortedLevels = Array.from(levelGroups.keys()).sort((a, b) => a - b)
    if (isReversed) sortedLevels.reverse()

    sortedLevels.forEach((level) => {
      const nodesAtLevel = levelGroups.get(level)
      let secondaryOffset = 0
      let maxPrimary = 0

      nodesAtLevel.forEach((nodeId) => {
        const node = nodes.find((n) => n.id === nodeId)
        const size = getSizeFromNode(node)

        const pos = isHorizontal
          ? { x: primaryOffset, y: secondaryOffset }
          : { x: secondaryOffset, y: primaryOffset }

        positions.set(nodeId, pos)

        if (isHorizontal) {
          secondaryOffset += size.h + vSep
          maxPrimary = Math.max(maxPrimary, size.w)
        } else {
          secondaryOffset += size.w + hSep
          maxPrimary = Math.max(maxPrimary, size.h)
        }
      })

      primaryOffset += maxPrimary + (isHorizontal ? hSep : vSep)
    })

    set({ isLayouting: false, layoutProgress: 100 })
    return positions
  },
}))
```

---

### 6.8 constants.js

**File:** `frontend/src/store/workflow/constants.js`  
**Lines:** 34  
**Purpose:** Shared constants and initial values.

#### Complete Source Code

```javascript
export const NODE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  DOCUMENT: 'document',
  INTERACTIVE: 'interactive',
  LOCATION: 'location',
  CONTACT: 'contact',
}

export const NODE_STATUS = {
  VALID: 'valid',
  INVALID: 'invalid',
  ISOLATED: 'isolated',
  VALIDATING: 'validating',
}

export const ACTION_TYPES = {
  reply: 'reply',
  BUTTON: 'button',
  LIST: 'list',
}

export const INITIAL_METADATA = {
  name: '',
  description: '',
  language: 'en',
  version: '1.0',
  trigger: [],
  created_at: new Date().toISOString(),
  updated_at: null,
  published: false,
}
```

---

### 6.9 Store Index & Helpers

**File:** `frontend/src/store/workflow/index.js`  
**Lines:** 61  
**Purpose:** Exports all stores and provides helper functions.

#### Complete Source Code

```javascript
// Re-export all stores
export { useNodeStore } from './nodeStore'
export { useActionStore } from './actionStore'
export { useCanvasStore } from './canvasStore'
export { useSelectionStore } from './selectionStore'
export { useMetadataStore } from './metadataStore'
export { useLayoutStore, LAYOUT_DIRECTION } from './layoutStore'
export * from './constants'

// Serialization helper
export { serializeWorkflow } from '@/utils/serialization/workflowData'

/**
 * Get complete workflow state for saving
 */
export const getWorkflowState = () => {
  const { default: nodeStore } = require('./nodeStore')
  const { default: actionStore } = require('./actionStore')
  const { default: metadataStore } = require('./metadataStore')

  const nodes = useNodeStore.getState().nodes.map((n) => {
    const copy = { ...n }
    delete copy._dimensions
    delete copy._actions
    return copy
  })

  const actions = useActionStore.getState().actions
  const metadata = useMetadataStore.getState().metadata

  return { nodes, actions, metadata }
}

/**
 * Set complete workflow state (for loading)
 */
export const setWorkflowState = ({ nodes, actions, metadata }) => {
  useNodeStore.getState().setNodes(nodes || [])
  useActionStore.getState().setActions(actions || [])
  useMetadataStore.getState().setMetadata(metadata || {})

  // Sync actions to nodes
  nodes?.forEach((node) => {
    const nodeActions = (actions || []).filter(
      (a) => a.from_message_id === node.id || a.from === node.id
    )
    useNodeStore.getState().syncNodeActions(node.id, nodeActions)
  })

  // Revalidate all nodes
  nodes?.forEach((node) => {
    useNodeStore.getState().revalidateNode(node.id)
  })
}

/**
 * Reset all stores to initial state
 */
export const resetWorkflowState = () => {
  useNodeStore.getState().resetNodes()
  useActionStore.getState().resetActions()
  useMetadataStore.getState().resetMetadata()
  useCanvasStore.getState().resetCanvas()
  useSelectionStore.getState().clearSelection()
}
```

---

## 7. Custom Hooks

### 7.1 useNode.js

**File:** `frontend/src/store/hooks/useNode.js`  
**Lines:** 49  
**Purpose:** Abstracts node store usage with canvas-aware positioning.

#### Complete Source Code

```javascript
import { useCallback, useMemo } from 'react'
import { useNodeStore, useCanvasStore } from '../workflow'

export const useNode = () => {
  const nodes = useNodeStore((state) => state.nodes)
  const validationErrors = useNodeStore((state) => state.validationErrors)
  const addNodeStore = useNodeStore((state) => state.addNode)
  const updateNode = useNodeStore((state) => state.updateNode)
  const removeNode = useNodeStore((state) => state.removeNode)
  const updateNodePosition = useNodeStore((state) => state.updateNodePosition)
  const getNodeById = useNodeStore((state) => state.getNodeById)
  const canvasState = useCanvasStore()

  const addNode = useCallback(
    (type) => {
      return addNodeStore(type, canvasState)
    },
    [addNodeStore, canvasState]
  )

  const getNode = useCallback(
    (id) => {
      return getNodeById(id)
    },
    [getNodeById]
  )

  const getErrors = useCallback(
    (nodeId) => {
      return validationErrors[nodeId] || []
    },
    [validationErrors]
  )

  return useMemo(
    () => ({
      nodes,
      validationErrors,
      addNode,
      updateNode,
      removeNode,
      updateNodePosition,
      getNode,
      getErrors,
    }),
    [nodes, validationErrors, addNode, updateNode, removeNode, updateNodePosition, getNode, getErrors]
  )
}
```

#### Hook API

| Method | Returns | Description |
|--------|---------|-------------|
| `nodes` | Node[] | All nodes |
| `validationErrors` | Object | Errors by node ID |
| `addNode(type)` | nodeId | Create node at canvas center |
| `updateNode(id, updates)` | void | Update node |
| `removeNode(id)` | void | Delete node |
| `updateNodePosition(id, pos)` | void | Move node |
| `getNode(id)` | Node | Get node by ID |
| `getErrors(id)` | Error[] | Get validation errors |

---

### 7.2 useAction.js

**File:** `frontend/src/store/hooks/useAction.js`  
**Lines:** 87  
**Purpose:** Abstracts action store with node synchronization.

#### Complete Source Code

```javascript
import { useCallback, useMemo } from 'react'
import { useActionStore } from '../workflow'
import { useNodeStore } from '../workflow'

export const useAction = () => {
  const actions = useActionStore((state) => state.actions)
  const connectingFrom = useActionStore((state) => state.connectingFrom)
  const addActionStore = useActionStore((state) => state.addAction)
  const updateActionStore = useActionStore((state) => state.updateAction)
  const removeActionStore = useActionStore((state) => state.removeAction)
  const startConnection = useActionStore((state) => state.startConnection)
  const finishConnection = useActionStore((state) => state.finishConnection)
  const cancelConnection = useActionStore((state) => state.cancelConnection)
  const getActionsForNodeStore = useActionStore((state) => state.getActionsForNode)
  const getActionByIdStore = useActionStore((state) => state.getActionById)

  const syncNodeActions = useNodeStore((state) => state.syncNodeActions)
  const revalidateNode = useNodeStore((state) => state.revalidateNode)

  const addAction = useCallback(
    (fromNodeId, subtype = 'reply') => {
      const actionId = addActionStore(fromNodeId, subtype)
      // Sync updated actions to the node
      const nodeActions = getActionsForNodeStore(fromNodeId)
      syncNodeActions(fromNodeId, nodeActions)
      revalidateNode(fromNodeId)
      return actionId
    },
    [addActionStore, syncNodeActions, revalidateNode, getActionsForNodeStore]
  )

  const updateAction = useCallback(
    (actionId, updates) => {
      updateActionStore(actionId, updates)
    },
    [updateActionStore]
  )

  const removeAction = useCallback(
    (actionId) => {
      const action = getActionByIdStore(actionId)
      const fromNodeId = action?.from_message_id || action?.from

      removeActionStore(actionId)

      if (fromNodeId) {
        const remaining = getActionsForNodeStore(fromNodeId)
        syncNodeActions(fromNodeId, remaining)
        revalidateNode(fromNodeId)
      }
    },
    [removeActionStore, getActionByIdStore, syncNodeActions, revalidateNode, getActionsForNodeStore]
  )

  const getActionsForNode = useCallback(
    (nodeId) => {
      return getActionsForNodeStore(nodeId)
    },
    [getActionsForNodeStore]
  )

  const getActionById = useCallback(
    (id) => {
      return getActionByIdStore(id)
    },
    [getActionByIdStore]
  )

  return useMemo(
    () => ({
      actions,
      connectingFrom,
      addAction,
      updateAction,
      removeAction,
      startConnection,
      finishConnection,
      cancelConnection,
      getActionsForNode,
      getActionById,
    }),
    [
      actions,
      connectingFrom,
      addAction,
      updateAction,
      removeAction,
      startConnection,
      finishConnection,
      cancelConnection,
      getActionsForNode,
      getActionById,
    ]
  )
}
```

---

## 8. Utility Functions

### 8.1 Layout Utilities

#### dimensions.js

**File:** `frontend/src/utils/layout/dimensions.js`  
**Lines:** 62

```javascript
// Base dimensions for node components
export const BASE_DIMENSIONS = {
  width: 256,             // standard node width
  headerHeight: 42,
  footerHeight: 12,
  bodyHeight: 40,
  mediaPreviewHeight: 80,
  actionButtonHeight: 32,
  actionSpacing: 4,
  padding: 8,
}

export const calculateNodeDimensions = (node) => {
  let height = BASE_DIMENSIONS.headerHeight

  // Add media preview height if node has header content
  if (node.header_type && !['none', 'text'].includes(node.header_type)) {
    height += BASE_DIMENSIONS.mediaPreviewHeight
  }

  // Add body height
  height += BASE_DIMENSIONS.bodyHeight

  // Add footer if present
  if (node.footer_data && node.footer_data.length > 0) {
    height += BASE_DIMENSIONS.footerHeight
  }

  // Add space for action buttons in interactive nodes
  if (node.type == 'interactive') {
    const actionCount = (node._actions || []).length

    if (actionCount > 0 && actionCount < 4) {
      height += (BASE_DIMENSIONS.actionButtonHeight + BASE_DIMENSIONS.actionSpacing) * actionCount
    } else if (actionCount >= 4) {
      height += BASE_DIMENSIONS.actionButtonHeight
    }
  } else {
    height += BASE_DIMENSIONS.actionButtonHeight
  }

  height += BASE_DIMENSIONS.padding

  return { width: BASE_DIMENSIONS.width, height }
}

export const getSizeFromNode = (node) => {
  if (node && node._dimensions) {
    return { w: node._dimensions.width, h: node._dimensions.height }
  }
  const dims = calculateNodeDimensions(node || {})
  return { w: dims.width, h: dims.height }
}
```

#### collision.js

**File:** `frontend/src/utils/layout/collision.js`  
**Lines:** 33

```javascript
import { getSizeFromNode } from './dimensions'

export const isColliding = (pos, size, nodes) =>
  nodes.some((n) => {
    const nSize = getSizeFromNode(n)
    return !(
      pos.x + size.w < n.position.x ||
      pos.x > n.position.x + nSize.w ||
      pos.y + size.h < n.position.y ||
      pos.y > n.position.y + nSize.h
    )
  })

export const findFreePosition = (center, size, nodes, step = 50, maxIter = 20) => {
  for (let i = 0; i < maxIter; i++) {
    const offsets = [
      { x: i * step, y: 0 },
      { x: -i * step, y: 0 },
      { x: 0, y: i * step },
      { x: 0, y: -i * step },
      { x: i * step, y: i * step },
      { x: -i * step, y: -i * step },
      { x: i * step, y: -i * step },
      { x: -i * step, y: i * step },
    ]
    for (const offset of offsets) {
      const candidate = { x: center.x + offset.x, y: center.y + offset.y }
      if (!isColliding(candidate, size, nodes)) return candidate
    }
  }
  return center
}
```

#### positioning.js

**File:** `frontend/src/utils/layout/positioning.js`  
**Lines:** 81

```javascript
import { getSizeFromNode } from './dimensions'

export const calculateCanvasCenter = ({ pan, zoom, viewport }) => ({
  x: (viewport.width / 2 - pan.x) / zoom,
  y: (viewport.height / 2 - pan.y) / zoom,
})

export const resolveNodePosition = (position, nodeId, nodeSize, allNodes, padding = 20) => {
  const MOVE_STEP = 40
  const MAX_ATTEMPTS = 5

  let newPosition = { ...position }
  let attempts = 0
  
  const hasOverlap = (pos) => {
    const rect1 = {
      left: pos.x - padding,
      right: pos.x + nodeSize.w + padding,
      top: pos.y - padding,
      bottom: pos.y + nodeSize.h + padding,
    }
    
    return allNodes.some((otherNode) => {
      if (otherNode.id === nodeId) return false
      const otherSize = getSizeFromNode(otherNode)
      
      const rect2 = {
        left: otherNode.position.x,
        right: otherNode.position.x + otherSize.w,
        top: otherNode.position.y,
        bottom: otherNode.position.y + otherSize.h,
      }

      return (
        rect1.left < rect2.right &&
        rect1.right > rect2.left &&
        rect1.top < rect2.bottom &&
        rect1.bottom > rect2.top
      )
    })
  }

  // Spiral pattern to find non-overlapping position
  while (hasOverlap(newPosition) && attempts < MAX_ATTEMPTS) {
    attempts++
    const angles = Array.from({ length: 8 }, (_, i) => (Math.PI * 2 * i) / 8)
    let bestPosition = newPosition
    let minOverlaps = Infinity

    for (const angle of angles) {
      const testPos = {
        x: position.x + Math.cos(angle) * MOVE_STEP * attempts,
        y: position.y + Math.sin(angle) * MOVE_STEP * attempts,
      }
      const overlapsCount = allNodes.reduce(
        (count, n) => (n.id !== nodeId && hasOverlap(testPos) ? count + 1 : count),
        0
      )
      if (overlapsCount < minOverlaps) {
        minOverlaps = overlapsCount
        bestPosition = testPos
      }
      if (overlapsCount === 0) {
        newPosition = testPos
        break
      }
    }
    newPosition = bestPosition
  }

  return newPosition
}
```

---

### 8.2 Validation Utilities

**File:** `frontend/src/utils/validation/nodeSchema.js`  
**Lines:** 67

#### Complete Source Code

```javascript
import { WhatsAppMessageSchema } from '@/types/messageType'
import { actionSchema } from '@/types/actionsTypes'

export const validateNode = async (node, actions) => {
  try {
    await WhatsAppMessageSchema.parseAsync(node)

    // Determine if isolated (interactive with no actions)
    const isIsolated = node.type === 'interactive' && (!actions || actions.length === 0)

    return {
      status: isIsolated ? 'isolated' : 'valid',
      validationDetails: null,
    }
  } catch (error) {
    if (error.name === 'ZodError') {
      return {
        status: 'invalid',
        validationDetails: error.errors,
      }
    }
    console.error('Validation failed:', error)
    return {
      status: 'invalid',
      validationDetails: [{ message: 'Unknown validation error' }],
    }
  }
}

export const validateAction = (action) => {
  try {
    actionSchema.parse(action)
    return { isValid: true, errors: null }
  } catch (error) {
    return { isValid: false, errors: error || [{ message: 'Unknown validation error' }] }
  }
}

export const calculateWorkflowStats = (nodes, actions) => {
  const stats = {
    totalNodes: nodes.length,
    validNodes: 0,
    invalidNodes: 0,
    isolatedNodes: 0,
    totalActions: actions.length,
    connectedActions: 0,
  }

  nodes.forEach((node) => {
    switch (node.status) {
      case 'valid':
        stats.validNodes++
        break
      case 'invalid':
        stats.invalidNodes++
        break
      case 'isolated':
        stats.isolatedNodes++
        break
    }
  })

  stats.connectedActions = actions.filter((a) => a.to || a.to_message_id).length

  return stats
}
```

---

### 8.3 Serialization Utilities

**File:** `frontend/src/utils/serialization/workflowData.js`  
**Lines:** 94

#### Complete Source Code

```javascript
import { v4 as uuidv4 } from 'uuid'
import { calculateNodeDimensions } from '../layout/dimensions'

export const createNodeDefault = (type) => {
  const id = uuidv4()
  const now = new Date().toISOString()

  const baseNode = {
    id,
    type,
    subtype: null,
    header_type: null,
    header_data: null,
    body_data: '',
    footer_data: '',
    position: { x: 0, y: 0 },
    extra_meta: {},
    created_at: now,
    updated_at: now,
  }

  switch (type) {
    case 'text':
      // No preset data
      break
    case 'image':
      baseNode.header_type = 'image'
      baseNode.header_data = ''
      baseNode.body_data = ''
      baseNode.extra_meta = { preview: false }
      break
    case 'video':
      baseNode.header_type = 'video'
      baseNode.header_data = ''
      baseNode.body_data = ''
      baseNode.extra_meta = { preview: false }
      break
    case 'document':
      baseNode.header_type = 'document'
      baseNode.header_data = ''
      baseNode.body_data = ''
      baseNode.extra_meta = { preview: false, filename: '' }
      break
    case 'interactive':
      baseNode.subtype = 'reply'
      baseNode.body_data = ''
      baseNode.extra_meta = { options: [] }
      break
    case 'location':
      baseNode.extra_meta = { latitude: 0, longitude: 0 }
      break
    case 'contact':
      baseNode.extra_meta = { contact_name: '', phone_number: '' }
      break
  }

  // Pre-calculate dimensions
  baseNode._dimensions = calculateNodeDimensions(baseNode)

  return baseNode
}

export const serializeWorkflow = (nodes, actions, metadata) => {
  return {
    metadata,
    nodes: nodes.map((n) => {
      const copy = { ...n }
      delete copy._dimensions
      delete copy._actions
      return copy
    }),
    actions,
  }
}

export const createDefaultAction = (fromNodeId, subtype = 'reply') => {
  const id = uuidv4()
  const now = new Date().toISOString()

  return {
    id,
    from_message_id: fromNodeId,
    to_message_id: null,
    workflow_target_id: null,
    action_type: subtype,
    text: '',
    description: null,
    delay_seconds: 0,
    extra_data: {},
    created_at: now,
    updated_at: now,
  }
}
```

---

## 9. Type Definitions & Schemas

### 9.1 messageType.js - Zod Schemas

**File:** `frontend/src/types/messageType.js`  
**Lines:** 160

#### Type Enums

```javascript
export const TYPE_ENUM = [
  "text",
  "image",
  "video",
  "document",
  "interactive",
  "location",
  "contact",
]

export const SUBTYPE_ENUM = [
  "reply",
  "list",
  "cta",
  "location_request",
  "address_request",
]
```

#### Base Message Schema

```javascript
import { z } from "zod"
import { v4 as uuidv4 } from "uuid"

const baseMessageSchema = z.object({
  id: z.string().default(() => uuidv4()),
  type: z.enum(TYPE_ENUM),
  subtype: z.enum(SUBTYPE_ENUM).nullable().optional(),
  header_type: z.enum(["text", "image", "video", "document"]).nullable().default(null),
  header_data: z.string().nullable().optional(),
  body_data: z.string().optional(),
  footer_data: z.string().max(60, "Footer too long (max 60 characters)").optional(),
  position: z.object({ x: z.number(), y: z.number() }).optional(),
  extra_meta: z.object({
    preview: z.boolean().optional(),
    filename: z.string().max(240, "Filename too long").optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    contact_name: z.string().optional(),
    phone_number: z.string().optional(),
    options: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  }).optional(),
  created_at: z.preprocess((arg) => (arg ? new Date(arg) : new Date()), z.date()).optional(),
  updated_at: z.preprocess((arg) => (arg ? new Date(arg) : new Date()), z.date()).optional(),
}).strict()
```

#### Type-Specific Schemas

| Type | Required Fields | Constraints |
|------|-----------------|-------------|
| `text` | body_data | min 1, max 4096 chars |
| `image` | header_data | Valid URL, .jpg/.jpeg/.png |
| `video` | header_data | Valid URL, .mp4 |
| `document` | header_data | Valid URL, .pdf/.doc/.docx |
| `interactive` | subtype, body_data | min 1, max 1024 chars |
| `location` | latitude, longitude | Numbers |
| `contact` | contact_name, phone_number | Strings |

#### Union Schema

```javascript
export const WhatsAppMessageSchema = z.union([
  textMessageSchema,
  imageMessageSchema,
  videoMessageSchema,
  documentMessageSchema,
  interactiveMessageSchema,
  locationMessageSchema,
  contactMessageSchema,
])
```

---

### 9.2 actionsTypes.js

**File:** `frontend/src/types/actionsTypes.js`  
**Lines:** 19

```javascript
import { z } from "zod"

export const ACTION_TYPES = [
  "reply", "list", "cta_url", "location_request"
]

export const actionSchema = z.object({
  id: z.string().min(1),
  from_message_id: z.string().min(1),
  to_message_id: z.string().nullable().optional(),
  workflow_target_id: z.string().nullable().optional(),
  action_type: z.enum(ACTION_TYPES),
  text: z.string().min(1),
  description: z.string().max(300).nullable().optional(),
  delay_seconds: z.number().int().min(0).nullable().optional(),
  created_at: z.preprocess((arg) => (arg ? new Date(arg) : new Date()), z.date()).optional(),
  updated_at: z.preprocess((arg) => (arg ? new Date(arg) : new Date()), z.date()).optional(),
})
```

---

### 9.3 formSchema.js

**File:** `frontend/src/types/formSchema.js`  
**Lines:** 116

#### Form Field Definitions

```javascript
export const FORM_SCHEMA = {
  core: [
    { name: 'type', label: 'Message Type', type: 'select', disabled: true },
    { name: 'subtype', label: 'Interaction Type', type: 'select',
      options: [
        { value: 'reply', label: 'Quick Reply (3 max)' },
        { value: 'list', label: 'List Message (10 max)' },
        { value: 'cta', label: 'Call to Action (2 max)' },
      ],
      conditional: (node) => node.type === 'interactive',
    },
  ],
  header: [
    { name: 'header_type', label: 'Header Type', type: 'select',
      options: [
        { value: 'none', label: 'No Header' },
        { value: 'text', label: 'Text Header' },
        { value: 'image', label: 'Image' },
        { value: 'video', label: 'Video' },
        { value: 'document', label: 'Document' },
      ],
    },
    { name: 'header_data', label: 'Media URL', type: 'text', inputType: 'url' },
  ],
  body: [
    { name: 'body_data', label: 'Message Text', type: 'textarea', rows: 4,
      maxLength: (node) => (node.type === 'text' ? 4096 : 1024),
    },
  ],
  footer: [
    { name: 'footer_data', label: 'Footer Text (Optional)', type: 'text', maxLength: 60 },
  ],
  special: [
    { name: 'extra_meta.latitude', label: 'Latitude', type: 'number', step: 0.000001 },
    { name: 'extra_meta.longitude', label: 'Longitude', type: 'number', step: 0.000001 },
    { name: 'extra_meta.contact_name', label: 'Contact Name', type: 'text' },
    { name: 'extra_meta.phone_number', label: 'Phone Number', type: 'text', inputType: 'tel' },
  ],
}
```

#### Helper Functions

```javascript
export const getVisibleFields = (node) => {
  const allSections = [
    ...FORM_SCHEMA.core,
    ...FORM_SCHEMA.header,
    ...FORM_SCHEMA.body,
    ...FORM_SCHEMA.footer,
    ...FORM_SCHEMA.special,
  ]
  return allSections.filter((field) => !field.conditional || field.conditional(node))
}

export const getMaxActionsForSubtype = (subtype) => {
  const limits = { reply: 3, list: 10, cta: 2 }
  return limits[subtype] || 3
}
```

---

## 10. API Integration

**File:** `frontend/src/api/workflowService.js`  
**Lines:** 97

#### Complete API Service

```javascript
import { api } from './axios'

export const workflowService = {
  /**
   * Get all workflows with pagination
   */
  getAllWorkflows: async (params) => {
    const { data } = await api.get('/workflows/', { params })
    return data
  },

  /**
   * Get workflow by ID
   */
  getWorkflow: async (id, complete = false) => {
    const { data } = await api.get(\/workflows/\\, { params: { complete } })
    return data
  },

  /**
   * Search workflows
   */
  searchWorkflows: async (query) => {
    const { data } = await api.get('/workflows/search', { params: { q: query } })
    return data
  },

  /**
   * Create new workflow
   */
  createWorkflow: async (payload) => {
    const { data } = await api.post('/workflows/', payload)
    return data
  },

  /**
   * Update existing workflow
   */
  updateWorkflow: async (id, payload) => {
    const { data } = await api.put(\/workflows/\\, payload)
    return data
  },

  /**
   * Delete workflow
   */
  deleteWorkflow: async (id) => {
    const { data } = await api.delete(\/workflows/\\)
    return data
  },

  /**
   * Publish workflow
   */
  publishWorkflow: async (id, validate = true) => {
    const { data } = await api.post(\/workflows/\/publish\, { validate })
    return data
  },

  /**
   * Duplicate workflow
   */
  duplicateWorkflow: async (id, newName) => {
    const { data } = await api.post(\/workflows/\/duplicate\, { name: newName })
    return data
  },

  /**
   * Validate workflow
   */
  validateWorkflow: async (id) => {
    const { data } = await api.get(\/workflows/\/validate\)
    return data
  }
}
```

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/workflows/` | List all workflows |
| GET | `/workflows/:id` | Get workflow by ID |
| GET | `/workflows/search` | Search workflows |
| POST | `/workflows/` | Create workflow |
| PUT | `/workflows/:id` | Update workflow |
| DELETE | `/workflows/:id` | Delete workflow |
| POST | `/workflows/:id/publish` | Publish workflow |
| POST | `/workflows/:id/duplicate` | Duplicate workflow |
| GET | `/workflows/:id/validate` | Validate workflow |

---

## 11. Data Flow Diagrams

### Complete Data Flow

```mermaid
flowchart TB
    subgraph User Interface
        A[CanvasToolbar]
        B[CanvasArea]
        C[PropertiesPanel]
    end

    subgraph Hooks Layer
        D[useNode]
        E[useAction]
    end

    subgraph Store Layer
        F[nodeStore]
        G[actionStore]
        H[canvasStore]
        I[selectionStore]
        J[metadataStore]
        K[layoutStore]
    end

    subgraph Utility Layer
        L[dimensions]
        M[collision]
        N[positioning]
        O[validation]
        P[serialization]
    end

    subgraph API Layer
        Q[workflowService]
    end

    A --> D
    B --> F & G & H & I & J
    C --> D & E & F

    D --> F & H
    E --> G & F

    F --> L & O
    G --> P
    K --> L & M & N

    A --> Q
```

### Node Creation Flow

```mermaid
sequenceDiagram
    participant User
    participant Toolbar
    participant useNode
    participant nodeStore
    participant canvasStore
    participant utilities

    User->>Toolbar: Click node type
    Toolbar->>useNode: addNode(type)
    useNode->>canvasStore: Get pan, zoom, viewport
    useNode->>nodeStore: addNode(type, canvasSettings)
    nodeStore->>utilities: createNodeDefault(type)
    utilities-->>nodeStore: baseNode
    nodeStore->>utilities: calculateCanvasCenter()
    nodeStore->>utilities: findFreePosition()
    nodeStore-->>useNode: nodeId
    useNode-->>Toolbar: nodeId
```

### Save Workflow Flow

```mermaid
sequenceDiagram
    participant User
    participant Toolbar
    participant getWorkflowState
    participant Stores
    participant API

    User->>Toolbar: Click Save
    Toolbar->>getWorkflowState: Get state
    getWorkflowState->>Stores: Get nodes, actions, metadata
    Stores-->>getWorkflowState: Raw data
    getWorkflowState->>getWorkflowState: Remove _dimensions, _actions
    getWorkflowState-->>Toolbar: {nodes, actions, metadata}
    Toolbar->>API: createWorkflow(payload)
    API-->>Toolbar: {workflow_id}
    Toolbar->>Stores: setMetadata({id: workflow_id})
```

---

## 12. Styling Guide

### Color Palette

| Category | Color | Tailwind Class | Hex |
|----------|-------|----------------|-----|
| Primary | Blue | `text-blue-600` | #2563eb |
| Success | Green | `text-green-600` | #16a34a |
| Warning | Amber | `text-amber-600` | #d97706 |
| Error | Red | `text-red-600` | #dc2626 |
| Trigger | Purple | `text-purple-600` | #9333ea |

### Shadow System

```css
/* Default node shadow */
shadow-[0_2px_8px_rgba(0,0,0,0.08)]

/* Hover state */
hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)]

/* Invalid node - Red glow */
shadow-[0_4px_20px_rgba(239,68,68,0.4)]

/* Isolated node - Amber glow */
shadow-[0_4px_20px_rgba(245,158,11,0.4)]

/* Trigger node */
shadow-[0_2px_8px_rgba(139,92,246,0.15)]
```

### Component Patterns

**Node Card:**
```jsx
<div className="bg-white rounded-xl overflow-hidden transition-all duration-200">
```

**Gradient Headers:**
```jsx
<div className="bg-gradient-to-r from-gray-50/80 to-white border-b border-gray-100">
```

**Canvas Background:**
```jsx
style={{
  backgroundImage: 'radial-gradient(circle, rgba(156,163,175,0.3) 1px, transparent 1px)',
  backgroundSize: '20px 20px',
}}
```

---

## 13. Use Cases & Examples

### Example 1: Welcome Flow

```javascript
// Create welcome message
const welcomeId = addNode('text')
updateNode(welcomeId, {
  body_data: 'Welcome to our service! How can I help you today?'
})

// Create interactive menu
const menuId = addNode('interactive')
updateNode(menuId, {
  subtype: 'reply',
  body_data: 'Please select an option below:'
})

// Add buttons
addAction(menuId, 'reply') // Sales
addAction(menuId, 'reply') // Support
addAction(menuId, 'reply') // FAQ

// Configure triggers
setMetadata({
  name: 'Welcome Flow',
  triggers: [
    { type: 'literal', value: 'hello' },
    { type: 'starts_with', value: 'hi' }
  ]
})
```

### Example 2: Product Catalog

```javascript
// Product image message
const productId = addNode('image')
updateNode(productId, {
  header_data: 'https://example.com/product.jpg',
  body_data: 'Check out our latest product! Premium quality at the best price.',
  footer_data: 'Limited stock available'
})

// CTA button
const ctaId = addNode('interactive')
updateNode(ctaId, {
  subtype: 'cta',
  body_data: 'Click below to purchase:'
})

const ctaAction = addAction(ctaId, 'cta')
updateAction(ctaAction, {
  text: 'Buy Now',
  extra_data: { url: 'https://shop.example.com/product' }
})
```

### Example 3: Customer Support Menu

```javascript
const supportMenu = addNode('interactive')
updateNode(supportMenu, {
  subtype: 'list',
  body_data: 'Select your issue category:',
  extra_meta: { button_text: 'View Categories' }
})

const issues = ['Billing', 'Shipping', 'Returns', 'Technical', 'Other']
issues.forEach(issue => {
  const actionId = addAction(supportMenu.id, 'list')
  updateAction(actionId, {
    text: issue,
    description: \Get help with \ issues\
  })
})
```

---

## 14. Best Practices

### State Management

1. **Use Immer for Complex Updates**
```javascript
set(produce((draft) => {
  const node = draft.nodes.find(n => n.id === id)
  if (node) Object.assign(node, updates)
}))
```

2. **Memoize Selectors**
```javascript
const errors = useMemo(() => validationErrors[node.id] || [], [validationErrors, node.id])
```

3. **Stable Callback References**
```javascript
const handleUpdate = useCallback((updates) => {
  updateNode(node.id, updates)
}, [node.id, updateNode])
```

### Component Patterns

1. **Use React.memo for Expensive Components**
```javascript
export default React.memo(function MessageNode({ node }) { ... })
```

2. **Separate Concerns in Custom Hooks**
```javascript
// useNode handles node + canvas context
// useAction handles action + node sync
```

3. **Validate Early**
```javascript
// Validate on every update, not just on save
updateNode: async (id, updates) => {
  // ...update logic
  get().revalidateNode(id)
}
```

---

## 15. Performance Considerations

### Current Optimizations

| Technique | Implementation |
|-----------|----------------|
| React.memo | All node components |
| useMemo | Derived state calculations |
| useCallback | Event handlers |
| Immer | Immutable updates |
| Lazy dimensions | Calculated on demand |

### Recommendations

| Issue | Solution |
|-------|----------|
| Large workflows (100+ nodes) | Implement virtualization |
| Frequent updates | Debounce position updates |
| Complex validation | Use Web Workers |
| Canvas performance | Use Canvas API for connections |

---

## 16. Troubleshooting Guide

### Common Issues

| Problem | Cause | Solution |
|---------|-------|----------|
| Node not appearing | Position off-canvas | Check pan/zoom, use auto-layout |
| Connection fails | Self-connection or duplicate | Check error message toast |
| Validation errors | Missing required fields | Check red highlights in properties |
| Save fails | Network or auth issue | Check console, verify API endpoint |

### Debug Mode

```javascript
// Enable store debugging
if (process.env.NODE_ENV === 'development') {
  window.debugStores = {
    nodes: useNodeStore,
    actions: useActionStore,
    canvas: useCanvasStore,
    selection: useSelectionStore,
    metadata: useMetadataStore,
  }
}
```

### Validation Error Codes

| Error Path | Message | Fix |
|------------|---------|-----|
| `body_data` | "Message text is required" | Add body text |
| `header_data` | "Invalid image URL" | Use valid URL with correct extension |
| `footer_data` | "Footer too long" | Max 60 characters |
| `subtype` | Required for interactive | Select reply/list/cta |

---

## Summary

The NewWorkflows component provides a complete visual workflow builder with:

- **14 React components** for UI
- **7 Zustand stores** for state management
- **3 custom hooks** for abstractions
- **9 utility files** for layout, validation, serialization
- **4 type definition files** with Zod schemas
- **1 API service** for backend integration

Total codebase: ~3,500 lines of production code.

---

*Documentation generated: January 2026*

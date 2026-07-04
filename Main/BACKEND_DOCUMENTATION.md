# ChatBot Automation - Backend Documentation

**Version:** 1.0  
**Last Updated:** January 12, 2026  
**Framework:** Flask + SQLAlchemy  
**Database:** PostgreSQL (via SQLAlchemy ORM)

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Database Schema](#database-schema)
   - [Workflows Table](#1-workflows-table)
   - [Workflow Triggers Table](#2-workflow_triggers-table)
   - [Message Nodes Table](#3-message_nodes-table)
   - [Actions Table](#4-actions-table)
   - [Entity Relationships](#entity-relationships)
   - [Database Enums](#database-enums)
4. [API Reference](#api-reference)
   - [Workflow APIs](#workflow-apis)
   - [Webhook APIs](#webhook-apis)
5. [Services Layer](#services-layer)
6. [Data Schemas & Validation](#data-schemas--validation)
7. [Configuration](#configuration)
8. [Database Migrations](#database-migrations)
9. [Error Handling](#error-handling)
10. [Logging](#logging)
11. [Development Setup](#development-setup)

---

## Overview

The ChatBot Automation backend is a Flask-based API server that manages WhatsApp chatbot workflows. It provides a comprehensive system for creating, managing, and executing automated conversation flows through a visual workflow builder.

### Key Features

- **Visual Workflow Management**: Create and manage complex chatbot conversation flows
- **Trigger-based Activation**: Support for multiple trigger types (literal, starts_with, contains, etc.)
- **Message Node System**: Handle different message types (text, images, buttons, lists, carousels, etc.)
- **Action Orchestration**: Define user interactions and navigation paths
- **WhatsApp Integration**: Direct webhook integration with WhatsApp Business API
- **Workflow Versioning**: Track and manage workflow versions
- **Status Management**: Draft, Published, and Archived workflow states

### Tech Stack

- **Framework**: Flask 2.x
- **ORM**: SQLAlchemy 2.x
- **Database**: PostgreSQL
- **Validation**: Pydantic 2.x
- **CORS**: Flask-CORS
- **Migrations**: Alembic
- **Python Version**: 3.10+

---

## Architecture

The backend follows a layered architecture pattern:

```
┌─────────────────────────────────────┐
│         Flask Routes Layer          │  (HTTP Endpoints)
├─────────────────────────────────────┤
│         Services Layer              │  (Business Logic)
├─────────────────────────────────────┤
│      Repository Layer (Optional)    │  (Data Access)
├─────────────────────────────────────┤
│         Models Layer                │  (SQLAlchemy ORM)
├─────────────────────────────────────┤
│         Database Layer              │  (PostgreSQL)
└─────────────────────────────────────┘
```

### Directory Structure

```
backend/
├── app/
│   ├── models/              # SQLAlchemy ORM models
│   │   ├── workflow.py
│   │   ├── workflowTrigger.py
│   │   ├── messageNode.py
│   │   └── actions.py
│   ├── routes/              # Flask blueprints & endpoints
│   │   ├── workflow_routes.py
│   │   └── webhook_routes.py
│   ├── services/            # Business logic layer
│   │   ├── workflows/
│   │   │   ├── workflow.py
│   │   │   ├── workflow_trigger.py
│   │   │   ├── message_node.py
│   │   │   ├── action.py
│   │   │   └── workflow_orchestrations.py
│   │   └── whatsapp/
│   │       ├── client.py
│   │       └── automation_service.py
│   ├── schemas/             # Pydantic validation schemas
│   │   └── workflows/
│   │       ├── workflow_schema.py
│   │       ├── workflow_triggers_schema.py
│   │       ├── message_node_schema.py
│   │       └── action_schema.py
│   ├── repository/          # Data access layer
│   └── utils/               # Utility functions
│       └── logger.py
├── migrations/              # Alembic migration scripts
├── database.py              # Database configuration
├── config.py                # Application configuration
├── app.py                   # Flask application entry point
└── requirements.txt         # Python dependencies
```

---

## Database Schema

The database schema consists of four primary tables with well-defined relationships to support complex workflow automation.

### Database Schema Diagram

```
┌──────────────────────────┐
│       workflows          │
├──────────────────────────┤
│ id (PK)                  │
│ name                     │
│ description              │
│ language                 │
│ version                  │
│ status (ENUM)            │
│ created_at               │
│ updated_at               │
└──────────────┬───────────┘
               │
               │ 1:N
               ├──────────────────────────────────────┐
               │                                      │
               │                                      │
      ┌────────▼──────────┐              ┌──────────▼──────────┐
      │ workflow_triggers │              │   message_nodes     │
      ├───────────────────┤              ├─────────────────────┤
      │ id (PK)           │              │ id (PK)             │
      │ workflow_id (FK)  │              │ workflow_id (FK)    │
      │ type (ENUM)       │              │ type (ENUM)         │
      │ trigger           │              │ header_type (ENUM)  │
      │ created_at        │              │ header_data (JSON)  │
      │ updated_at        │              │ body                │
      └───────────────────┘              │ footer              │
                                         │ extras (JSON)       │
                                         │ created_at          │
                                         │ updated_at          │
                                         └──────────┬──────────┘
                                                    │
                                                    │ 1:N
                                         ┌──────────▼──────────┐
                                         │      actions        │
                                         ├─────────────────────┤
                                         │ id (PK)             │
                                         │ message_id (FK)     │
                                         │ next_message_id (FK)│
                                         │ next_workflow_id(FK)│
                                         │ action_type (ENUM)  │
                                         │ title               │
                                         │ description         │
                                         │ delay_seconds       │
                                         │ extra_data (JSON)   │
                                         │ created_at          │
                                         │ updated_at          │
                                         └─────────────────────┘
```

---

### 1. `workflows` Table

**Purpose**: Stores the main workflow metadata and configuration.

#### Table Definition

| Column Name   | Data Type              | Constraints                    | Description                                  |
|---------------|------------------------|--------------------------------|----------------------------------------------|
| `id`          | INTEGER                | PRIMARY KEY, AUTO_INCREMENT    | Unique workflow identifier                   |
| `name`        | VARCHAR(255)           | NOT NULL                       | Display name of the workflow                 |
| `description` | TEXT                   | NULLABLE                       | Detailed description of workflow purpose     |
| `language`    | VARCHAR(10)            | NOT NULL, DEFAULT 'en'         | Language code (ISO 639-1)                    |
| `version`     | VARCHAR(20)            | NOT NULL, DEFAULT '1.0'        | Semantic version (e.g., 1.0, 2.1)           |
| `status`      | ENUM                   | NOT NULL                       | Workflow state: draft/published/archived     |
| `created_at`  | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Record creation timestamp                    |
| `updated_at`  | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Last update timestamp (auto-updated)         |

#### SQLAlchemy Model

```python
from sqlalchemy import Integer, String, Text, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base, TimestampMixin
from enum import Enum
from sqlalchemy import Enum as SQLEnum

class WorkflowStatusEnum(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"

class Workflow(Base, TimestampMixin):
    __tablename__ = "workflows"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    language: Mapped[str] = mapped_column(String(10), default="en", nullable=False)
    version: Mapped[str] = mapped_column(String(20), default="1.0", nullable=False)
    status: Mapped[WorkflowStatusEnum] = mapped_column(SQLEnum(WorkflowStatusEnum), nullable=False)

    # Relationships
    messages = relationship("MessageNode", back_populates="workflow", cascade="all, delete-orphan")
    triggers = relationship("WorkflowTrigger", back_populates="workflow", cascade="all, delete-orphan")
    actions = relationship("Action", back_populates="workflow", cascade="all, delete-orphan")
```

#### Business Rules

- **Name Validation**: Must be non-empty after trimming whitespace
- **Version Format**: Must follow semantic versioning (e.g., "1.0", "2.3")
- **Language Code**: ISO 639-1 format (e.g., "en", "es", "fr")
- **Cascade Delete**: Deleting a workflow removes all associated triggers, messages, and actions
- **Status Lifecycle**: draft → published → archived (can be republished from archived)

#### Usage Examples

```python
# Creating a new workflow
workflow = Workflow(
    name="Welcome Flow",
    description="Greets new users and collects basic information",
    language="en",
    version="1.0",
    status=WorkflowStatusEnum.DRAFT
)

# Publishing a workflow
workflow.status = WorkflowStatusEnum.PUBLISHED

# Archiving a workflow
workflow.status = WorkflowStatusEnum.ARCHIVED
```

---

### 2. `workflow_triggers` Table

**Purpose**: Defines trigger conditions that activate a workflow based on user messages.

#### Table Definition

| Column Name   | Data Type              | Constraints                    | Description                                  |
|---------------|------------------------|--------------------------------|----------------------------------------------|
| `id`          | INTEGER                | PRIMARY KEY, AUTO_INCREMENT    | Unique trigger identifier                    |
| `workflow_id` | INTEGER                | FOREIGN KEY → workflows(id)    | Reference to parent workflow                 |
| `type`        | ENUM                   | NOT NULL                       | Trigger matching algorithm                   |
| `trigger`     | VARCHAR(255)           | NOT NULL                       | Text pattern to match                        |
| `created_at`  | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Record creation timestamp                    |
| `updated_at`  | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Last update timestamp                        |

#### Foreign Key Constraints

- `workflow_id` → `workflows.id` **ON DELETE CASCADE**

#### SQLAlchemy Model

```python
import enum
from database import Base, TimestampMixin
from sqlalchemy import Integer, String, Enum, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

class TriggerTypeEnum(enum.Enum):
    LITERAL = "literal"          # Exact match
    STARTS_WITH = "starts_with"  # Message starts with trigger text
    ENDS_WITH = "ends_with"      # Message ends with trigger text
    CONTAINS = "contains"        # Message contains trigger text anywhere
    EVENT = "event"              # Dashboard-driven action (future feature)

class WorkflowTrigger(Base, TimestampMixin):
    __tablename__ = "workflow_triggers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    workflow_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("workflows.id", ondelete="CASCADE"), 
        nullable=False
    )
    type: Mapped[TriggerTypeEnum] = mapped_column(Enum(TriggerTypeEnum), nullable=False)
    trigger: Mapped[str] = mapped_column(String(255), nullable=False)

    workflow = relationship("Workflow", back_populates="triggers")
```

#### Trigger Types Explained

| Type          | Description                        | Example                                      |
|---------------|------------------------------------|----------------------------------------------|
| `literal`     | Exact case-insensitive match      | "hello" matches "hello", "Hello", "HELLO"    |
| `starts_with` | Message must begin with text      | "buy" matches "buy now", "buying guide"      |
| `ends_with`   | Message must end with text        | "please" matches "help please", "info please"|
| `contains`    | Text appears anywhere in message  | "price" matches "What's the price?", "pricing"|
| `event`       | Triggered by system events        | Scheduled messages, dashboard actions         |

#### Business Rules

- **Multiple Triggers**: A workflow can have multiple triggers
- **Case Sensitivity**: All trigger matching is case-insensitive
- **Priority**: If multiple workflows match, the most specific (literal) takes precedence
- **Validation**: Trigger text cannot be empty after trimming

#### Usage Examples

```python
# Welcome message trigger (exact match)
trigger1 = WorkflowTrigger(
    workflow_id=1,
    type=TriggerTypeEnum.LITERAL,
    trigger="hi"
)

# Help flow trigger (contains keyword)
trigger2 = WorkflowTrigger(
    workflow_id=2,
    type=TriggerTypeEnum.CONTAINS,
    trigger="help"
)

# Product inquiry trigger (starts with)
trigger3 = WorkflowTrigger(
    workflow_id=3,
    type=TriggerTypeEnum.STARTS_WITH,
    trigger="product"
)
```

---

### 3. `message_nodes` Table

**Purpose**: Stores individual message components within a workflow, supporting various WhatsApp message types.

#### Table Definition

| Column Name    | Data Type              | Constraints                    | Description                                  |
|----------------|------------------------|--------------------------------|----------------------------------------------|
| `id`           | INTEGER                | PRIMARY KEY, AUTO_INCREMENT    | Unique message node identifier               |
| `workflow_id`  | INTEGER                | FOREIGN KEY → workflows(id)    | Reference to parent workflow                 |
| `type`         | ENUM                   | NOT NULL, DEFAULT 'text'       | WhatsApp message type                        |
| `header_type`  | ENUM                   | NULLABLE                       | Optional header media type                   |
| `header_data`  | JSON                   | NULLABLE                       | Header configuration (URL, text, etc.)       |
| `body`         | VARCHAR(4096)          | NULLABLE                       | Main message content/text                    |
| `footer`       | VARCHAR(60)            | NULLABLE                       | Optional footer text                         |
| `extras`       | JSON                   | NULLABLE                       | Additional message-specific data             |
| `created_at`   | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Record creation timestamp                    |
| `updated_at`   | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Last update timestamp                        |

#### Foreign Key Constraints

- `workflow_id` → `workflows.id` **ON DELETE CASCADE**

#### SQLAlchemy Model

```python
from typing import Optional, Dict, Any
from sqlalchemy import String, Text, Integer, JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base, TimestampMixin
from enum import Enum
from sqlalchemy import Enum as SQLEnum

class MessageTypeEnum(str, Enum):
    INTERACTIVE_ADDRESS = "address_message"
    AUDIO = "audio"
    CONTACTS = "contacts"
    DOCUMENT = "document"
    IMAGE = "image"
    INTERACTIVE_CAT_URL = "cta_url"
    INTERACTIVE_LIST = "list"
    INTERACTIVE_MEDIA_CAROUSEL = "carousel"
    INTERACTIVE_REPLY_BUTTON = "button"
    LOCATION = "location"
    INTERACTIVE_LOCATION_REQUEST = "location_request_message"
    TEXT = "text"
    VIDEO = "video"
    TEMPLATE = "template"
    INTERACTIVE_FLOW = "flow"

class HeaderTypeEnum(str, Enum):
    TEXT = "text"
    IMAGE = "image"
    VIDEO = "video"
    DOCUMENT = "document"
    LOCATION = "location"

class MessageNode(Base, TimestampMixin):
    __tablename__ = "message_nodes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    workflow_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("workflows.id", ondelete="CASCADE"), 
        nullable=False
    )
    type: Mapped[MessageTypeEnum] = mapped_column(
        SQLEnum(MessageTypeEnum), 
        nullable=False, 
        default=MessageTypeEnum.TEXT
    )
    header_type: Mapped[Optional[HeaderTypeEnum]] = mapped_column(
        SQLEnum(HeaderTypeEnum), 
        nullable=True
    )
    header_data: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)
    body: Mapped[Optional[str]] = mapped_column(String(4096), nullable=True)
    footer: Mapped[Optional[str]] = mapped_column(String(60), nullable=True)
    extras: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)

    # Relationships
    workflow = relationship("Workflow", back_populates="messages")
    actions = relationship(
        "Action", 
        back_populates="message", 
        cascade="all, delete-orphan", 
        foreign_keys="Action.message_id"
    )
    source_actions = relationship(
        "Action", 
        back_populates="next_message", 
        foreign_keys="Action.next_message_id"
    )
```

#### Message Types Explained

| Type                  | Description                              | Use Case                                    |
|-----------------------|------------------------------------------|---------------------------------------------|
| `text`                | Plain text message                       | Simple messages, questions                  |
| `button`              | Interactive buttons (up to 3)            | Yes/No questions, Quick actions             |
| `list`                | Interactive list (up to 10 items)        | Menu selection, Product categories          |
| `carousel`            | Media carousel with multiple cards       | Product showcases, Image galleries          |
| `image`               | Image message                            | Product photos, Diagrams                    |
| `video`               | Video message                            | Tutorials, Demonstrations                   |
| `audio`               | Audio message                            | Voice notes, Music                          |
| `document`            | Document attachment (PDF, DOCX, etc.)    | Brochures, Forms, Manuals                   |
| `location`            | GPS coordinates                          | Store locations, Delivery addresses         |
| `contacts`            | Contact card (vCard)                     | Share contact information                   |
| `cta_url`             | Call-to-action URL button                | Website links, Registration forms           |
| `template`            | WhatsApp approved message template       | Notifications, Updates (24h window bypass)  |
| `flow`                | WhatsApp Flow integration                | Forms, Multi-step interactions              |
| `address_message`     | Interactive address collection           | Shipping details, Registration              |
| `location_request_message` | Request user's current location     | Nearby store finder, Delivery tracking      |

#### JSON Field Structures

**header_data** examples:

```json
// Text header
{
  "text": "Special Offer!"
}

// Image header
{
  "link": "https://example.com/image.jpg"
}

// Video header
{
  "link": "https://example.com/video.mp4"
}

// Document header
{
  "link": "https://example.com/document.pdf",
  "filename": "Product Catalog.pdf"
}
```

**extras** examples:

```json
// For button type
{
  "buttons": [
    {"id": "btn_1", "title": "Yes"},
    {"id": "btn_2", "title": "No"},
    {"id": "btn_3", "title": "Maybe"}
  ]
}

// For list type
{
  "button": "View Options",
  "sections": [
    {
      "title": "Products",
      "rows": [
        {"id": "prod_1", "title": "Product A", "description": "Description A"},
        {"id": "prod_2", "title": "Product B", "description": "Description B"}
      ]
    }
  ]
}

// For carousel type
{
  "cards": [
    {
      "header": {"type": "image", "link": "url1"},
      "body": {"text": "Card 1"},
      "buttons": [{"type": "quick_reply", "text": "View"}]
    }
  ]
}
```

#### Business Rules

- **Body Length**: Maximum 4096 characters for main body text
- **Footer Length**: Maximum 60 characters
- **Header Requirement**: Some message types require specific header types
- **Validation**: Message type determines which fields are required/optional
- **Cascade Delete**: Deleting a message node removes all associated actions

#### Usage Examples

```python
# Simple text message
text_message = MessageNode(
    workflow_id=1,
    type=MessageTypeEnum.TEXT,
    body="Welcome to our service! How can we help you today?"
)

# Button message with header
button_message = MessageNode(
    workflow_id=1,
    type=MessageTypeEnum.INTERACTIVE_REPLY_BUTTON,
    header_type=HeaderTypeEnum.TEXT,
    header_data={"text": "Choose an option"},
    body="What would you like to do?",
    footer="Reply with a button",
    extras={
        "buttons": [
            {"id": "opt_1", "title": "View Products"},
            {"id": "opt_2", "title": "Contact Support"},
            {"id": "opt_3", "title": "Track Order"}
        ]
    }
)

# List message
list_message = MessageNode(
    workflow_id=1,
    type=MessageTypeEnum.INTERACTIVE_LIST,
    header_type=HeaderTypeEnum.TEXT,
    header_data={"text": "Our Products"},
    body="Select a product category:",
    extras={
        "button": "View Categories",
        "sections": [
            {
                "title": "Electronics",
                "rows": [
                    {"id": "elec_1", "title": "Smartphones", "description": "Latest models"},
                    {"id": "elec_2", "title": "Laptops", "description": "Gaming & Business"}
                ]
            }
        ]
    }
)
```

---

### 4. `actions` Table

**Purpose**: Defines user interactions and navigation paths between message nodes or workflows.

#### Table Definition

| Column Name        | Data Type              | Constraints                    | Description                                  |
|--------------------|------------------------|--------------------------------|----------------------------------------------|
| `id`               | INTEGER                | PRIMARY KEY, AUTO_INCREMENT    | Unique action identifier                     |
| `message_id`       | INTEGER                | FOREIGN KEY → message_nodes(id)| Source message containing this action        |
| `next_message_id`  | INTEGER                | FOREIGN KEY → message_nodes(id)| Target message to navigate to                |
| `next_workflow_id` | INTEGER                | FOREIGN KEY → workflows(id)    | Target workflow to navigate to               |
| `action_type`      | ENUM                   | NOT NULL                       | Type of action/interaction                   |
| `title`            | VARCHAR(100)           | NOT NULL                       | Display text for the action                  |
| `description`      | TEXT                   | NULLABLE                       | Additional context for the action            |
| `delay_seconds`    | FLOAT                  | NULLABLE, DEFAULT 0.0          | Delay before executing next step (seconds)   |
| `extra_data`       | JSON                   | NULLABLE                       | Action-specific configuration                |
| `created_at`       | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Record creation timestamp                    |
| `updated_at`       | TIMESTAMP WITH TZ      | NOT NULL, DEFAULT NOW()        | Last update timestamp                        |

#### Foreign Key Constraints

- `message_id` → `message_nodes.id` **ON DELETE CASCADE**
- `next_message_id` → `message_nodes.id` **ON DELETE SET NULL**
- `next_workflow_id` → `workflows.id` **ON DELETE SET NULL**

#### SQLAlchemy Model

```python
from typing import Optional, Dict, Any
from sqlalchemy import Float, String, Integer, ForeignKey, Enum as SqlEnum, JSON, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base, TimestampMixin
from enum import Enum

class ActionTypeEnum(str, Enum):
    REPLY = "reply"                    # User text/button reply
    CTA_URL = "cta_url"                # Call-to-action URL button
    NAVIGATE = "navigate"              # Navigate to another message/workflow
    FLOW = "flow"                      # WhatsApp Flow interaction
    LIST_ITEM = "list_item"            # List selection
    LOCATION_REQUEST = "location_request"  # Request user location

class Action(Base, TimestampMixin):
    __tablename__ = "actions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    message_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("message_nodes.id", ondelete="CASCADE"), 
        nullable=False
    )
    next_message_id: Mapped[Optional[int]] = mapped_column(
        Integer, 
        ForeignKey("message_nodes.id", ondelete="SET NULL"), 
        nullable=True
    )
    next_workflow_id: Mapped[Optional[int]] = mapped_column(
        Integer, 
        ForeignKey("workflows.id", ondelete="SET NULL"), 
        nullable=True
    )
    action_type: Mapped[ActionTypeEnum] = mapped_column(SqlEnum(ActionTypeEnum), nullable=False)
    title: Mapped[str] = mapped_column(String(100), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    delay_seconds: Mapped[Optional[float]] = mapped_column(
        Float, 
        nullable=True, 
        default=0.0, 
        server_default="0.0"
    )
    extra_data: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)

    # Relationships
    message = relationship("MessageNode", back_populates="actions", foreign_keys=[message_id])
    next_message = relationship(
        "MessageNode", 
        back_populates="source_actions", 
        foreign_keys=[next_message_id]
    )
    workflow = relationship("Workflow", back_populates="actions", foreign_keys=[next_workflow_id])
```

#### Action Types Explained

| Type               | Description                           | Navigation Behavior                         |
|--------------------|---------------------------------------|---------------------------------------------|
| `reply`            | User replies with button/text         | Goes to `next_message_id` or `next_workflow_id` |
| `cta_url`          | External URL call-to-action           | Opens URL, can continue to next message     |
| `navigate`         | Direct navigation (no user input)     | Automatically proceeds to next step         |
| `flow`             | WhatsApp Flow interaction             | Launches flow, then proceeds based on result|
| `list_item`        | User selects from list                | Goes to message based on list item ID       |
| `location_request` | Request user's GPS location           | Captures location, proceeds to next message |

#### Navigation Logic

```
┌─────────────────────┐
│   Message Node      │
│   (List Message)    │
└──────────┬──────────┘
           │
           ├─── Action 1 (list_item: "Product A") ──→ Message Node 2
           │
           ├─── Action 2 (list_item: "Product B") ──→ Message Node 3
           │
           └─── Action 3 (list_item: "Support")   ──→ Workflow 2
```

#### JSON extra_data Examples

```json
// For CTA URL action
{
  "url": "https://example.com/products",
  "display_text": "View Full Catalog"
}

// For Flow action
{
  "flow_id": "123456789",
  "flow_token": "token_xyz",
  "screen": "WELCOME"
}

// For conditional navigation
{
  "condition": "user_role",
  "mappings": {
    "customer": 101,
    "admin": 102
  }
}
```

#### Business Rules

- **Navigation Exclusivity**: An action can point to either `next_message_id` OR `next_workflow_id`, not both
- **Orphaned Actions**: If `next_message_id` is deleted, action remains but navigation becomes null (dead end)
- **Delay Execution**: `delay_seconds` controls timing between messages (0 = immediate)
- **Title Requirement**: All actions must have a non-empty title
- **Cascade Delete**: Deleting a message node removes all its actions

#### Usage Examples

```python
# Button reply action
reply_action = Action(
    message_id=1,
    next_message_id=2,
    action_type=ActionTypeEnum.REPLY,
    title="Yes, continue",
    description="User confirms to proceed",
    delay_seconds=0.5
)

# URL call-to-action
cta_action = Action(
    message_id=1,
    next_message_id=3,
    action_type=ActionTypeEnum.CTA_URL,
    title="Visit Website",
    extra_data={
        "url": "https://example.com/products",
        "display_text": "Browse Products"
    }
)

# Navigate to different workflow
workflow_nav_action = Action(
    message_id=5,
    next_workflow_id=2,
    action_type=ActionTypeEnum.NAVIGATE,
    title="Switch to Support Flow",
    description="User needs assistance",
    delay_seconds=1.0
)

# List item selection
list_action = Action(
    message_id=4,
    next_message_id=6,
    action_type=ActionTypeEnum.LIST_ITEM,
    title="Electronics",
    description="User selected electronics category",
    extra_data={
        "list_item_id": "elec_1",
        "category": "electronics"
    }
)
```

---

### Entity Relationships

#### Relationship Summary

1. **Workflow ↔ WorkflowTrigger**: One-to-Many
   - One workflow can have multiple triggers
   - Cascade delete: Deleting workflow removes all triggers

2. **Workflow ↔ MessageNode**: One-to-Many
   - One workflow contains multiple message nodes
   - Cascade delete: Deleting workflow removes all messages

3. **Workflow ↔ Action**: One-to-Many (via `next_workflow_id`)
   - Actions can navigate to other workflows
   - Set null on delete: Deleting target workflow nullifies action navigation

4. **MessageNode ↔ Action**: One-to-Many (Two relationships)
   - **Primary**: One message can have multiple actions (user choices)
   - **Secondary**: One message can be targeted by multiple actions from other messages
   - Cascade delete on primary: Deleting message removes its actions
   - Set null on secondary: Deleting target message nullifies navigation

#### Complete Relationship Graph

```
Workflow (1) ──────────────────────── (N) WorkflowTrigger
   │
   │ (1)
   │
   ├─────────────────────────────────── (N) MessageNode
   │                                          │
   │                                          │ (1)
   │                                          │
   │                                          └──── (N) Action
   │                                                  │
   │ (1)                                             │ (1)
   │                                                  │
   └──────────────────────────────────────────────────┘
                     (via next_workflow_id)
```

---

### Database Enums

#### WorkflowStatusEnum

```python
class WorkflowStatusEnum(str, Enum):
    DRAFT = "draft"          # Work in progress, not active
    PUBLISHED = "published"  # Active and can be triggered
    ARCHIVED = "archived"    # Inactive, kept for reference
```

**Status Transitions:**
- `draft` → `published` (via publish API)
- `published` → `archived` (manual archival)
- `archived` → `published` (can be republished)
- `draft` → `archived` (direct archival without publishing)

#### TriggerTypeEnum

```python
class TriggerTypeEnum(enum.Enum):
    LITERAL = "literal"          # Exact match (case-insensitive)
    STARTS_WITH = "starts_with"  # Message starts with trigger
    ENDS_WITH = "ends_with"      # Message ends with trigger
    CONTAINS = "contains"        # Trigger appears anywhere
    EVENT = "event"              # System/scheduled event (future)
```

#### MessageTypeEnum

```python
class MessageTypeEnum(str, Enum):
    INTERACTIVE_ADDRESS = "address_message"
    AUDIO = "audio"
    CONTACTS = "contacts"
    DOCUMENT = "document"
    IMAGE = "image"
    INTERACTIVE_CAT_URL = "cta_url"
    INTERACTIVE_LIST = "list"
    INTERACTIVE_MEDIA_CAROUSEL = "carousel"
    INTERACTIVE_REPLY_BUTTON = "button"
    LOCATION = "location"
    INTERACTIVE_LOCATION_REQUEST = "location_request_message"
    TEXT = "text"
    VIDEO = "video"
    TEMPLATE = "template"
    INTERACTIVE_FLOW = "flow"
```

#### HeaderTypeEnum

```python
class HeaderTypeEnum(str, Enum):
    TEXT = "text"
    IMAGE = "image"
    VIDEO = "video"
    DOCUMENT = "document"
    LOCATION = "location"
```

#### ActionTypeEnum

```python
class ActionTypeEnum(str, Enum):
    REPLY = "reply"                    # Button/text reply
    CTA_URL = "cta_url"                # External URL
    NAVIGATE = "navigate"              # Direct navigation
    FLOW = "flow"                      # WhatsApp Flow
    LIST_ITEM = "list_item"            # List selection
    LOCATION_REQUEST = "location_request"  # GPS request
```

---

## API Reference

### Base URL

```
Development: http://localhost:5000
Production: https://api.yourdomain.com
```

### Authentication

Currently, the API does not implement authentication. In production, implement:
- JWT tokens via `Authorization: Bearer <token>` header
- API keys for webhook validation
- Role-based access control (RBAC)

---

### Workflow APIs

Base path: `/api/workflows`

#### 1. List All Workflows

**GET** `/api/workflows/`

Retrieve paginated list of workflows with optional status filtering.

**Query Parameters:**

| Parameter | Type    | Required | Default | Description                          |
|-----------|---------|----------|---------|--------------------------------------|
| `page`    | integer | No       | 1       | Page number (1-indexed)              |
| `limit`   | integer | No       | 10      | Items per page (max 100)             |
| `status`  | string  | No       | -       | Filter by status: draft/published/archived |

**Example Request:**

```bash
GET /api/workflows/?page=1&limit=20&status=published
```

**Response (200 OK):**

```json
{
  "workflows": [
    {
      "id": 1,
      "name": "Welcome Flow",
      "description": "Greets new users",
      "language": "en",
      "version": "1.0",
      "status": "published",
      "created_at": "2026-01-10T10:30:00Z",
      "updated_at": "2026-01-11T15:45:00Z"
    }
  ],
  "total": 45,
  "page": 1,
  "limit": 20,
  "has_next": true,
  "has_prev": false
}
```

---

#### 2. Get Workflow by ID

**GET** `/api/workflows/<workflow_id>`

Retrieve detailed information about a specific workflow.

**Query Parameters:**

| Parameter  | Type    | Required | Default | Description                               |
|------------|---------|----------|---------|-------------------------------------------|
| `complete` | boolean | No       | false   | Include full workflow graph (nodes + actions) |

**Example Requests:**

```bash
# Basic metadata only
GET /api/workflows/1

# Full workflow with nodes and actions
GET /api/workflows/1?complete=true
```

**Response without `complete` (200 OK):**

```json
{
  "id": 1,
  "name": "Welcome Flow",
  "description": "Greets new users",
  "language": "en",
  "version": "1.0",
  "status": "published",
  "created_at": "2026-01-10T10:30:00Z",
  "updated_at": "2026-01-11T15:45:00Z"
}
```

**Response with `complete=true` (200 OK):**

```json
{
  "metadata": {
    "id": 1,
    "name": "Welcome Flow",
    "description": "Greets new users",
    "language": "en",
    "version": "1.0",
    "status": "published",
    "created_at": "2026-01-10T10:30:00Z",
    "updated_at": "2026-01-11T15:45:00Z"
  },
  "nodes": [
    {
      "id": 101,
      "workflow_id": 1,
      "type": "text",
      "body": "Welcome! How can we help you?",
      "footer": null,
      "header_type": null,
      "header_data": null,
      "extras": null
    }
  ],
  "actions": [
    {
      "id": 201,
      "message_id": 101,
      "next_message_id": 102,
      "next_workflow_id": null,
      "action_type": "reply",
      "title": "Get Started",
      "description": null,
      "delay_seconds": 0.5,
      "extra_data": null
    }
  ],
  "triggers": [
    {
      "id": 1,
      "workflow_id": 1,
      "type": "literal",
      "trigger": "hi"
    }
  ]
}
```

**Error Response (404 Not Found):**

```json
{
  "error": "Workflow not found"
}
```

---

#### 3. Create Workflow

**POST** `/api/workflows/`

Create a new workflow. Supports two modes:
1. **Metadata-only**: Create empty workflow with basic info
2. **Complete workflow**: Create with nodes, actions, and triggers

**Request Body (Metadata-only):**

```json
{
  "name": "New Welcome Flow",
  "description": "Updated welcome message",
  "language": "en",
  "version": "1.0",
  "status": "draft"
}
```

**Request Body (Complete workflow):**

```json
{
  "metadata": {
    "name": "Product Inquiry Flow",
    "description": "Handles product questions",
    "language": "en",
    "version": "1.0",
    "published": false,
    "trigger": [
      {"type": "starts_with", "value": "product"},
      {"type": "contains", "value": "catalog"}
    ]
  },
  "nodes": [
    {
      "id": "node_1",
      "type": "text",
      "body": "Which product are you interested in?",
      "footer": null,
      "header_type": null,
      "header_data": null,
      "extras": null
    },
    {
      "id": "node_2",
      "type": "button",
      "header_type": "text",
      "header_data": {"text": "Categories"},
      "body": "Select a category:",
      "footer": "Reply with a button",
      "extras": {
        "buttons": [
          {"id": "btn_1", "title": "Electronics"},
          {"id": "btn_2", "title": "Clothing"}
        ]
      }
    }
  ],
  "actions": [
    {
      "from_message_id": "node_1",
      "to_message_id": "node_2",
      "action_type": "navigate",
      "title": "Show Categories",
      "description": null,
      "delay_seconds": 1.0,
      "extra_data": null
    }
  ]
}
```

**Response (201 Created):**

```json
{
  "message": "Workflow created successfully",
  "workflow_id": 5,
  "workflow": {
    "id": 5,
    "name": "Product Inquiry Flow",
    "description": "Handles product questions",
    "language": "en",
    "version": "1.0",
    "status": "draft",
    "created_at": "2026-01-12T02:30:00Z",
    "updated_at": "2026-01-12T02:30:00Z"
  }
}
```

**Error Response (400 Bad Request):**

```json
{
  "error": "Validation error",
  "message": "Workflow name cannot be empty"
}
```

---

#### 4. Update Workflow

**PUT** `/api/workflows/<workflow_id>`

Update an existing workflow. Supports partial updates.

**Request Body (Metadata update):**

```json
{
  "name": "Updated Welcome Flow",
  "description": "New description",
  "version": "1.1"
}
```

**Request Body (Complete workflow update):**

```json
{
  "metadata": {
    "name": "Updated Product Flow",
    "version": "2.0"
  },
  "nodes": [...],
  "actions": [...]
}
```

**Response (200 OK):**

```json
{
  "message": "Workflow updated successfully",
  "workflow": {
    "id": 1,
    "name": "Updated Welcome Flow",
    "description": "New description",
    "version": "1.1",
    "...": "..."
  }
}
```

---

#### 5. Delete Workflow

**DELETE** `/api/workflows/<workflow_id>`

Permanently delete a workflow and all associated data (triggers, messages, actions).

**Example Request:**

```bash
DELETE /api/workflows/3
```

**Response (200 OK):**

```json
{
  "message": "Workflow deleted successfully",
  "workflow_id": 3
}
```

**Error Response (404 Not Found):**

```json
{
  "error": "Workflow not found"
}
```

---

#### 6. Publish Workflow

**POST** `/api/workflows/<workflow_id>/publish`

Change workflow status from draft to published. Optionally validates structure before publishing.

**Request Body:**

```json
{
  "validate": true
}
```

**Response (200 OK):**

```json
{
  "message": "Workflow published successfully",
  "workflow_id": 1,
  "status": "published",
  "validation": {
    "valid": true,
    "errors": []
  }
}
```

**Error Response (400 Bad Request - Validation Failed):**

```json
{
  "error": "Workflow validation failed",
  "validation": {
    "valid": false,
    "errors": [
      "Workflow has no triggers defined",
      "Node 'node_5' has no outgoing actions (dead end)"
    ]
  }
}
```

---

#### 7. Duplicate Workflow

**POST** `/api/workflows/<workflow_id>/duplicate`

Create a copy of an existing workflow with all its nodes, actions, and triggers.

**Request Body:**

```json
{
  "name": "Copy of Welcome Flow"
}
```

**Response (201 Created):**

```json
{
  "message": "Workflow duplicated successfully",
  "original_id": 1,
  "new_workflow_id": 8,
  "workflow": {
    "id": 8,
    "name": "Copy of Welcome Flow",
    "version": "1.0",
    "status": "draft",
    "...": "..."
  }
}
```

---

#### 8. Validate Workflow

**GET** `/api/workflows/<workflow_id>/validate`

Validate workflow structure without publishing.

**Response (200 OK - Valid):**

```json
{
  "valid": true,
  "workflow_id": 1,
  "errors": [],
  "warnings": [
    "Workflow has 2 isolated nodes (no incoming connections)"
  ]
}
```

**Response (200 OK - Invalid):**

```json
{
  "valid": false,
  "workflow_id": 2,
  "errors": [
    "Workflow must have at least one trigger",
    "Node 'node_3' references non-existent message in action",
    "Circular dependency detected: node_1 → node_2 → node_1"
  ],
  "warnings": []
}
```

---

#### 9. Search Workflows

**GET** `/api/workflows/search`

Search workflows by name or description.

**Query Parameters:**

| Parameter | Type    | Required | Default | Description                   |
|-----------|---------|----------|---------|-------------------------------|
| `q`       | string  | Yes      | -       | Search query (min 1 char)     |
| `page`    | integer | No       | 1       | Page number                   |
| `limit`   | integer | No       | 10      | Items per page                |

**Example Request:**

```bash
GET /api/workflows/search?q=welcome&page=1&limit=10
```

**Response (200 OK):**

```json
{
  "workflows": [
    {
      "id": 1,
      "name": "Welcome Flow",
      "description": "Greets new users",
      "...": "..."
    }
  ],
  "total": 3,
  "query": "welcome"
}
```

---

### Webhook APIs

Base path: `/webhook`

#### 1. Verify Webhook

**GET** `/webhook`

WhatsApp webhook verification endpoint (required for WhatsApp Business API setup).

**Query Parameters:**

| Parameter           | Type   | Required | Description                        |
|---------------------|--------|----------|------------------------------------|
| `hub.mode`          | string | Yes      | Must be "subscribe"                |
| `hub.verify_token`  | string | Yes      | Must match `WHATSAPP_VERIFY_TOKEN` |
| `hub.challenge`     | string | Yes      | Challenge string to return         |

**Example Request:**

```bash
GET /webhook?hub.mode=subscribe&hub.verify_token=123456&hub.challenge=random_string
```

**Response (200 OK):**

```
random_string
```

**Error Response (403 Forbidden):**

```
Forbidden
```

**Error Response (400 Bad Request):**

```
BadRequest
```

---

#### 2. Handle Webhook Events

**POST** `/webhook`

Receives incoming WhatsApp messages and processes them through the workflow automation system.

**Request Body (Example):**

```json
{
  "object": "whatsapp_business_account",
  "entry": [
    {
      "id": "WHATSAPP_BUSINESS_ACCOUNT_ID",
      "changes": [
        {
          "value": {
            "messaging_product": "whatsapp",
            "metadata": {
              "display_phone_number": "1234567890",
              "phone_number_id": "PHONE_NUMBER_ID"
            },
            "contacts": [
              {
                "profile": {
                  "name": "John Doe"
                },
                "wa_id": "919876543210"
              }
            ],
            "messages": [
              {
                "from": "919876543210",
                "id": "wamid.XXX",
                "timestamp": "1673510400",
                "text": {
                  "body": "hi"
                },
                "type": "text"
              }
            ]
          },
          "field": "messages"
        }
      ]
    }
  ]
}
```

**Response (200 OK):**

```
EVENT_RECEIVED
```

**Processing Flow:**

1. Extract message from webhook payload
2. Match message against all published workflow triggers
3. Find matching workflow (priority: literal > starts_with > contains)
4. Load workflow's first message node
5. Send message via WhatsApp API
6. Store conversation state for handling subsequent user replies
7. Return acknowledgment to Meta

---

## Services Layer

The services layer implements business logic and orchestration.

### Key Services

#### 1. Workflow Service

**Location**: `app/services/workflows/workflow.py`

**Functions**:
- `get_all_workflows(page, limit, status)` - Paginated workflow listing
- `get_workflow_by_id(workflow_id)` - Single workflow retrieval
- `create_workflow(data)` - Create new workflow
- `update_workflow(workflow_id, data)` - Update workflow metadata
- `delete_workflow(workflow_id)` - Delete workflow
- `publish_workflow(workflow_id, validate_structure)` - Publish workflow
- `archive_workflow(workflow_id)` - Archive workflow
- `search_workflows(query, page, limit)` - Search by name/description

#### 2. Workflow Orchestration Service

**Location**: `app/services/workflows/workflow_orchestrations.py`

**Functions**:
- `save_complete_workflow(payload, workflow_id)` - Save complete workflow graph
- `load_complete_workflow(workflow_id)` - Load workflow with all relations
- `validate_workflow_structure(workflow_id)` - Validate graph integrity
- `duplicate_workflow(workflow_id, new_name)` - Clone workflow

**Validation Rules**:
- At least one trigger must exist
- No circular dependencies (A→B→A)
- All action references must point to existing nodes
- No orphaned nodes (except starting node)
- All interactive messages must have at least one action

#### 3. WhatsApp Automation Service

**Location**: `app/services/whatsapp/automation_service.py`

**Functions**:
- `process_webhook(payload)` - Main webhook processing logic
- `match_trigger(message_text)` - Find matching workflow trigger
- `execute_workflow(workflow_id, user_phone)` - Start workflow execution
- `handle_user_response(user_phone, response)` - Process user replies
- `send_message_node(node, user_phone)` - Send message via WhatsApp API

#### 4. WhatsApp Client

**Location**: `app/services/whatsapp/client.py`

**Functions**:
- `send_text_message(to, body)`
- `send_button_message(to, header, body, footer, buttons)`
- `send_list_message(to, header, body, button, sections)`
- `send_template_message(to, template_name, components)`
- `send_media_message(to, type, url, caption)`

---

## Data Schemas & Validation

All API requests and responses are validated using Pydantic schemas.

### Main Schemas

#### WorkflowMetadata

```python
class WorkflowMetadata(BaseModel):
    name: str                          # 1-255 chars, required
    description: Optional[str]         # Max 2000 chars
    language: str = "en"               # ISO 639-1 code
    version: str = "1.0"               # Semantic versioning
    published: bool = False
    trigger: Optional[List[Dict[str, str]]] = []

    # Validators ensure:
    # - Name is not empty after trimming
    # - Version follows "major.minor" format
    # - Triggers have valid type and non-empty value
```

#### WorkflowCreate

```python
class WorkflowCreate(BaseModel):
    name: str
    description: Optional[str]
    language: str = "en"
    version: str = "1.0"
    status: WorkflowStatusEnum = WorkflowStatusEnum.DRAFT
```

#### WorkflowUpdate

```python
class WorkflowUpdate(BaseModel):
    name: Optional[str]
    description: Optional[str]
    language: Optional[str]
    version: Optional[str]
    status: Optional[WorkflowStatusEnum]
    # All fields optional for partial updates
```

#### WorkflowCompletePayload

```python
class WorkflowCompletePayload(BaseModel):
    metadata: WorkflowMetadata
    nodes: List[Dict[str, Any]]        # Min 1 node required
    actions: List[Dict[str, Any]] = []

    # Model validator ensures:
    # - Node IDs are unique
    # - Action references point to existing nodes
    # - No circular dependencies
```

---

## Configuration

### Environment Variables

Create a `.env` file in the backend root:

```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/chatbot_automation

# WhatsApp Business API
WHATSAPP_ACCESS_TOKEN=your_access_token_here
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here
WHATSAPP_VERIFY_TOKEN=your_custom_verify_token_here
WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_account_id_here

# API Configuration
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=your_secret_key_here

# Logging
LOG_LEVEL=INFO
LOG_FILE=logs/app.log
```

### config.py

```python
import os
from dotenv import load_dotenv

load_dotenv()

SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL")
SQLALCHEMY_TRACK_MODIFICATIONS = False
```

---

## Database Migrations

The project uses Alembic for database migrations.

### Migration Files

Located in `migrations/versions/`:

1. `1eadb07d8a5a_create_actions_table.py` - Creates actions table
2. `95307c87c210_create_workflow_and_workflowtriggers_.py` - Creates workflows and triggers
3. `9525cb76772c_create_message_nodes_table.py` - Creates message_nodes table
4. `dc0754ac7360_removed_name_discription_and_language_.py` - Removes deprecated fields

### Common Migration Commands

```bash
# Create a new migration
alembic revision --autogenerate -m "Description of changes"

# Apply all pending migrations
alembic upgrade head

# Rollback one migration
alembic downgrade -1

# Check current migration
alembic current

# View migration history
alembic history
```

### Manual Migration Example

```python
# migrations/versions/xxx_add_priority_to_triggers.py
from alembic import op
import sqlalchemy as sa

def upgrade():
    op.add_column('workflow_triggers', 
        sa.Column('priority', sa.Integer(), nullable=True, default=0))

def downgrade():
    op.drop_column('workflow_triggers', 'priority')
```

---

## Error Handling

### Global Error Handler

```python
@app.errorhandler(Exception)
def handle_exception(e):
    if isinstance(e, HTTPException):
        logger.warning(f"{e.code} {e.name}: {request.path}")
        return jsonify(error=e.name, message=e.description), e.code
    logger.exception("Unhandled server error.")
    return jsonify(error="Internal Server Error"), 500
```

### Standard Error Response Format

```json
{
  "error": "Error Type",
  "message": "Detailed error message",
  "field": "fieldName",           // For validation errors
  "code": "ERROR_CODE"            // Machine-readable code
}
```

### Common Error Codes

| HTTP Code | Error Type            | Description                              |
|-----------|-----------------------|------------------------------------------|
| 400       | Bad Request           | Invalid input data, validation failure   |
| 404       | Not Found             | Resource doesn't exist                   |
| 409       | Conflict              | Duplicate resource, constraint violation |
| 422       | Unprocessable Entity  | Valid format but semantic errors         |
| 500       | Internal Server Error | Unexpected server error                  |

---

## Logging

### Logger Configuration

**Location**: `app/utils/logger.py`

```python
import logging
from logging.handlers import RotatingFileHandler
import os

def get_logger(name):
    logger = logging.getLogger(name)
    logger.setLevel(logging.INFO)
    
    # File handler
    if not os.path.exists('logs'):
        os.makedirs('logs')
    
    file_handler = RotatingFileHandler(
        'logs/app.log',
        maxBytes=10485760,  # 10MB
        backupCount=10
    )
    file_handler.setLevel(logging.INFO)
    
    # Console handler
    console_handler = logging.StreamHandler()
    console_handler.setLevel(logging.DEBUG)
    
    # Formatter
    formatter = logging.Formatter(
        '[%(asctime)s] %(levelname)s in %(module)s: %(message)s'
    )
    file_handler.setFormatter(formatter)
    console_handler.setFormatter(formatter)
    
    logger.addHandler(file_handler)
    logger.addHandler(console_handler)
    
    return logger
```

### Log Levels

- **DEBUG**: Detailed diagnostic information
- **INFO**: General informational messages
- **WARNING**: Warning messages (non-critical issues)
- **ERROR**: Error messages (operation failed)
- **CRITICAL**: Critical errors (system instability)

### Usage Example

```python
from app.utils.logger import get_logger

logger = get_logger(__name__)

logger.info(f"Processing workflow {workflow_id}")
logger.warning(f"Workflow {workflow_id} has no triggers")
logger.error(f"Failed to load workflow {workflow_id}: {str(e)}")
```

---

## Development Setup

### Prerequisites

- Python 3.10 or higher
- PostgreSQL 12 or higher
- pip (Python package manager)
- virtualenv (recommended)

### Installation Steps

```bash
# 1. Clone the repository
git clone <repository_url>
cd ChatBot_Automation/backend

# 2. Create virtual environment
python -m venv venv

# 3. Activate virtual environment
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt

# 5. Create .env file (see Configuration section)
# Edit .env with your database credentials and API keys

# 6. Initialize database
python
>>> from database import init_db
>>> init_db()
>>> exit()

# 7. Run migrations
alembic upgrade head

# 8. Start development server
python app.py
```

### Running the Application

```bash
# Development mode (with auto-reload)
python app.py

# Production mode (with gunicorn)
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Testing Database Connection

```python
from database import SessionLocal, engine
from app.models import Workflow

# Test connection
db = SessionLocal()
workflows = db.query(Workflow).all()
print(f"Found {len(workflows)} workflows")
db.close()
```

---

## Additional Resources

### Database Best Practices

1. **Always use transactions** for multi-table operations
2. **Close sessions** after use to prevent connection leaks
3. **Use indexes** on frequently queried fields (e.g., `workflow_id`, `status`)
4. **Implement soft deletes** for audit trails in production
5. **Regular backups** of production database

### Performance Optimization

```sql
-- Recommended indexes
CREATE INDEX idx_workflow_status ON workflows(status);
CREATE INDEX idx_workflow_triggers_workflow_id ON workflow_triggers(workflow_id);
CREATE INDEX idx_message_nodes_workflow_id ON message_nodes(workflow_id);
CREATE INDEX idx_actions_message_id ON actions(message_id);
CREATE INDEX idx_actions_next_message_id ON actions(next_message_id);
```

### Security Recommendations

1. **Implement authentication** (JWT tokens)
2. **Validate all inputs** (already using Pydantic)
3. **Rate limiting** on API endpoints
4. **SQL injection prevention** (using SQLAlchemy ORM)
5. **HTTPS only** in production
6. **Environment variable protection** (never commit `.env`)

---

## Troubleshooting

### Common Issues

**Issue**: Database connection error

```
Solution:
1. Verify DATABASE_URL in .env
2. Check PostgreSQL is running
3. Verify database exists: psql -l
4. Test connection: psql <DATABASE_URL>
```

**Issue**: Migration conflicts

```
Solution:
1. Check current version: alembic current
2. View history: alembic history
3. Rollback if needed: alembic downgrade <revision>
4. Delete conflicting migration file
5. Regenerate: alembic revision --autogenerate
```

**Issue**: Webhook not receiving messages

```
Solution:
1. Verify WHATSAPP_VERIFY_TOKEN matches Meta configuration
2. Check webhook URL is publicly accessible (use ngrok for local)
3. Verify WhatsApp Business API subscription
4. Check logs for errors: tail -f logs/app.log
```

---

## Changelog

### Version 1.0 (Current)

- Initial database schema with 4 core tables
- Complete workflow CRUD operations
- WhatsApp webhook integration
- Multi-trigger support
- Workflow validation and publishing
- Message node system with 14 message types
- Action-based navigation
- Alembic migrations setup

### Planned Features (v1.1)

- Authentication & authorization
- User management system
- Workflow analytics and metrics
- A/B testing for workflows
- Scheduled message triggers
- Campaign management
- WebSocket support for real-time updates

---

## Contact & Support

For questions or issues:
- **GitHub Issues**: [Repository URL]
- **Email**: [Support Email]
- **Documentation**: [Docs URL]

---

**End of Documentation**

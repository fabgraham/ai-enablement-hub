# AI Enablement Hub - Design Specification

## 1. Design Philosophy & Visual Reference

### 1.1 Core Design Principles

**Visual Reference**: This application uses a **clean SaaS-style layout** inspired by modern marketing pages (similar to the Monera screenshot reference).

**Key Characteristics**:
- Large hero section with clear value proposition
- Centered max-width container
- White rounded cards with light borders
- Pill-shaped buttons
- Generous spacing and white space
- Modern, minimal aesthetic

**IMPORTANT**:
- ❌ **Do NOT use SharePoint/Office default web-part styling**
- ❌ **Avoid** traditional SharePoint chrome, web parts, or Office UI patterns
- ✅ **Do aim for** a modern SaaS marketing page feel
- ✅ **Do use** contemporary web design patterns (cards, pills, generous spacing)

### 1.2 Design Goals
1. **Professional & Modern**: Feel like a contemporary SaaS application
2. **Clean & Spacious**: Generous white space, not cramped
3. **User-Friendly**: Clear visual hierarchy and intuitive interactions
4. **Consistent**: Unified design language across all components
5. **Accessible**: High contrast, readable typography, keyboard-friendly

---

## 2. Color Palette

### 2.1 Background Colors
```css
--color-bg-primary: #ffffff;      /* Pure white for cards */
--color-bg-secondary: #f5f5f6;    /* Light gray for page background */
--color-bg-tertiary: #f9fafb;     /* Subtle gray for hover states */
```

### 2.2 Border & Divider Colors
```css
--color-border-light: #e5e7eb;    /* Subtle border for cards and dividers */
--color-border-medium: #d1d5db;   /* Slightly darker for emphasis */
--color-border-dark: #9ca3af;     /* Active/selected states */
```

### 2.3 Text Colors
```css
--color-text-primary: #111827;    /* Main headings and important text */
--color-text-secondary: #6b7280;  /* Body text, descriptions */
--color-text-tertiary: #9ca3af;   /* Placeholder text, metadata */
--color-text-white: #ffffff;      /* Text on dark backgrounds */
```

### 2.4 Accent & Interactive Colors
```css
--color-accent-primary: #3b82f6;  /* Primary actions, links */
--color-accent-hover: #2563eb;    /* Hover state for primary */
--color-success: #10b981;         /* Success states, approved badges */
--color-warning: #f59e0b;         /* Warning states, draft badges */
--color-danger: #ef4444;          /* Delete actions, error states */
--color-info: #8b5cf6;            /* Info badges, archived states */
```

### 2.5 Badge & Chip Colors
```css
--color-badge-bg: #eff6ff;        /* Light blue background for badges */
--color-badge-text: #1e40af;      /* Dark blue text for badges */
--color-chip-bg: #f3f4f6;         /* Light gray for category chips */
--color-chip-active-bg: #e0e7ff;  /* Indigo tint for active chip */
--color-chip-active-text: #4338ca;/* Indigo text for active chip */
```

### 2.6 Shadow Colors
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
             0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
             0 4px 6px -2px rgba(0, 0, 0, 0.05);
```

---

## 3. Typography

### 3.1 Font Families
```css
--font-primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
                'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans',
                'Helvetica Neue', sans-serif;
--font-mono: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono',
             'Courier New', monospace;
```

### 3.2 Heading Styles

#### Hero Title (H1)
```css
font-size: 3.75rem;        /* 60px */
font-weight: 700;          /* Bold */
line-height: 1.1;
letter-spacing: -0.025em;  /* Tight */
color: var(--color-text-primary);
```

#### Section Title (H2)
```css
font-size: 1.875rem;       /* 30px */
font-weight: 700;
line-height: 1.2;
color: var(--color-text-primary);
```

#### Card Title (H3)
```css
font-size: 1.25rem;        /* 20px */
font-weight: 600;          /* Semi-bold */
line-height: 1.3;
color: var(--color-text-primary);
```

#### Subsection Title (H4)
```css
font-size: 1rem;           /* 16px */
font-weight: 600;
line-height: 1.4;
color: var(--color-text-secondary);
```

### 3.3 Body Text
```css
/* Regular body text */
font-size: 1rem;           /* 16px */
font-weight: 400;
line-height: 1.5;
color: var(--color-text-secondary);

/* Large body text (hero description) */
font-size: 1.125rem;       /* 18px */
line-height: 1.6;
```

### 3.4 Small Text
```css
font-size: 0.875rem;       /* 14px */
font-weight: 400;
line-height: 1.4;
color: var(--color-text-tertiary);
```

---

## 4. Spacing & Layout System

### 4.1 Spacing Scale
```css
--space-xs: 0.25rem;       /* 4px */
--space-sm: 0.5rem;        /* 8px */
--space-md: 1rem;          /* 16px */
--space-lg: 1.5rem;        /* 24px */
--space-xl: 2rem;          /* 32px */
--space-2xl: 3rem;         /* 48px */
--space-3xl: 4rem;         /* 64px */
--space-4xl: 5rem;         /* 80px */
--space-5xl: 6rem;         /* 96px */
```

### 4.2 Container Layout
```css
max-width: 1180px;
margin: 0 auto;
padding: 0 1.5rem;         /* 24px horizontal padding on mobile */
```

### 4.3 Border Radius
```css
--radius-sm: 0.375rem;     /* 6px - small elements */
--radius-md: 0.5rem;       /* 8px - buttons */
--radius-lg: 0.75rem;      /* 12px - chips */
--radius-xl: 1rem;         /* 16px - smaller cards */
--radius-2xl: 1.5rem;      /* 24px - main cards */
```

### 4.4 Page Structure
```
┌─────────────────────────────────────────┐
│ Page Background (#f5f5f6)              │
│ ┌─────────────────────────────────────┐ │
│ │ Container (max-width: 1180px)       │ │
│ │                                     │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ Hero Section                    │ │ │
│ │ │ (72-96px top padding)           │ │ │
│ │ └─────────────────────────────────┘ │ │
│ │                                     │ │
│ │ ┌──────────────┐ ┌───────────────┐ │ │
│ │ │ Prompt Space │ │   AI News     │ │ │
│ │ │    Card      │ │     Card      │ │ │
│ │ │    (65%)     │ │     (35%)     │ │ │
│ │ └──────────────┘ └───────────────┘ │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

---

## 5. Hero Section

### 5.1 Layout Structure
```
┌──────────────────────────────────────────────────────┐
│ Hero Container (full-width, centered, max-w: 1180px) │
│ ┌──────────────────────┐  ┌─────────────────────┐   │
│ │ Left Side            │  │ Right Side          │   │
│ │                      │  │                     │   │
│ │ [Badge]              │  │ Short description   │   │
│ │ Large Title          │  │ paragraph           │   │
│ │                      │  │                     │   │
│ └──────────────────────┘  └─────────────────────┘   │
└──────────────────────────────────────────────────────┘
```

### 5.2 Hero Badge
**Content**: "AI Enablement Hub"

**Style**:
```css
display: inline-block;
padding: 0.5rem 1rem;       /* 8px 16px */
background: var(--color-badge-bg);
color: var(--color-badge-text);
border-radius: var(--radius-lg);
font-size: 0.875rem;        /* 14px */
font-weight: 600;
margin-bottom: 1rem;
```

### 5.3 Hero Title
**Content**: "AI Enablement Hub"

**Style**:
```css
font-size: 3.75rem;         /* 60px on desktop */
font-weight: 700;
line-height: 1.1;
letter-spacing: -0.025em;
color: var(--color-text-primary);
margin-bottom: 0;

/* Responsive */
@media (max-width: 768px) {
  font-size: 2.5rem;        /* 40px on mobile */
}
```

### 5.4 Hero Description
**Content**: "Organise approved prompts, training material, and AI news for enablement."

**Style**:
```css
font-size: 1.125rem;        /* 18px */
line-height: 1.6;
color: var(--color-text-secondary);
max-width: 400px;           /* Constrain width on right side */
```

### 5.5 Hero Spacing
```css
padding-top: 4.5rem;        /* 72px - minimum */
padding-top: 6rem;          /* 96px - preferred */
padding-bottom: 3rem;       /* 48px */
gap: 3rem;                  /* 48px between left and right sides */
```

---

## 6. Card System

### 6.1 Base Card Style
All cards follow this foundational style:

```css
background: var(--color-bg-primary);
border: 1px solid var(--color-border-light);
border-radius: var(--radius-2xl);  /* 24px */
padding: var(--space-lg);          /* 24px */
box-shadow: var(--shadow-sm);
transition: box-shadow 0.2s ease;

/* Subtle hover effect (optional) */
&:hover {
  box-shadow: var(--shadow-md);
}
```

### 6.2 Content Section Layout
```css
display: flex;
gap: 1.5rem;                /* 24px gap between cards */
align-items: flex-start;

/* Responsive */
@media (max-width: 768px) {
  flex-direction: column;
  gap: 1.5rem;
}
```

### 6.3 Card Proportions
**Desktop (>768px)**:
- Prompt Space Card: `flex: 0 0 65%`
- AI News Card: `flex: 0 0 calc(35% - 1.5rem)`

**Mobile (≤768px)**:
- Both cards: `width: 100%` (stacked)

---

## 7. Prompt Space Card (Detailed)

### 7.1 Card Structure
```
┌─────────────────────────────────────────────────────┐
│ Prompt Space                    [+ New category]    │ ← Top Bar
├─────────────────────────────────────────────────────┤
│ [Sales Enablement ⓧ] [Partner ⓧ] [MindTickle ⓧ]...│ ← Category Chips
├─────────────────────────────────────────────────────┤
│ ┌───────────────────┐ ┌─────────────────────────┐  │
│ │ Upload Panel      │ │ Text Prompts Panel      │  │
│ │                   │ │                         │  │
│ │ Drop zone         │ │ Header + Add button     │  │
│ │ File list         │ │ Prompt list             │  │
│ └───────────────────┘ └─────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

### 7.2 Top Bar
**Layout**:
```css
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 1.5rem;      /* 24px */
```

**Title**:
```css
font-size: 1.25rem;         /* 20px */
font-weight: 600;
color: var(--color-text-primary);
```

**"+ New category" Button** (Ghost Pill):
```css
background: transparent;
border: 1px solid var(--color-border-medium);
color: var(--color-text-primary);
padding: 0.5rem 1rem;       /* 8px 16px */
border-radius: 9999px;      /* Full pill shape */
font-size: 0.875rem;        /* 14px */
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;

&:hover {
  background: var(--color-bg-tertiary);
  border-color: var(--color-border-dark);
}
```

### 7.3 Category Chips

**Container**:
```css
display: flex;
gap: 0.5rem;                /* 8px between chips */
overflow-x: auto;
padding-bottom: 0.5rem;     /* 8px for scrollbar */
margin-bottom: 1.5rem;      /* 24px */
scrollbar-width: thin;

/* Hide scrollbar on webkit browsers */
&::-webkit-scrollbar {
  height: 4px;
}
```

**Individual Chip**:
```css
display: inline-flex;
align-items: center;
gap: 0.5rem;                /* 8px between text and x icon */
padding: 0.5rem 0.875rem;   /* 8px 14px */
background: var(--color-chip-bg);
color: var(--color-text-secondary);
border-radius: var(--radius-lg);  /* 12px */
font-size: 0.875rem;        /* 14px */
font-weight: 500;
white-space: nowrap;
cursor: pointer;
border: 1px solid transparent;
transition: all 0.2s ease;

&:hover {
  background: var(--color-bg-tertiary);
  border-color: var(--color-border-medium);
}
```

**Active Chip (Sales Enablement)**:
```css
background: var(--color-chip-active-bg);
color: var(--color-chip-active-text);
border-color: var(--color-chip-active-text);
font-weight: 600;
```

**Delete Icon (x)** in chip:
```css
width: 14px;
height: 14px;
display: inline-flex;
align-items: center;
justify-content: center;
color: var(--color-text-tertiary);
cursor: pointer;
transition: color 0.2s ease;

&:hover {
  color: var(--color-danger);
}
```

### 7.4 Two-Panel Layout

**Container**:
```css
display: flex;
gap: 1.5rem;                /* 24px between panels */

@media (max-width: 768px) {
  flex-direction: column;
}
```

**Left Panel (Upload)**: `flex: 1`
**Right Panel (Text Prompts)**: `flex: 1`

---

### 7.5 Upload Panel (Left)

#### 7.5.1 Drop Zone
**Style**:
```css
border: 2px dashed var(--color-border-medium);
border-radius: var(--radius-xl);  /* 16px */
padding: 2rem;                    /* 32px */
text-align: center;
background: var(--color-bg-secondary);
cursor: pointer;
transition: all 0.2s ease;

&:hover, &.drag-over {
  border-color: var(--color-accent-primary);
  background: var(--color-badge-bg);
}
```

**Content**:
- Icon (upload/cloud icon, 32-48px size)
- Text: "Drop .doc, .docx or .pdf here"
- Sub-text: "or click to browse"

**Typography**:
```css
/* Main text */
font-size: 0.875rem;        /* 14px */
font-weight: 500;
color: var(--color-text-secondary);

/* Sub-text */
font-size: 0.75rem;         /* 12px */
color: var(--color-text-tertiary);
```

#### 7.5.2 File List

**Container**:
```css
margin-top: 1rem;           /* 16px */
display: flex;
flex-direction: column;
gap: 0.75rem;               /* 12px between files */
max-height: 300px;          /* Prevent card from growing forever */
overflow-y: auto;           /* Scroll when list is long */
```

**Empty State** (when no files):
```css
padding: 2rem;              /* 32px */
text-align: center;
color: var(--color-text-tertiary);
font-size: 0.875rem;        /* 14px */
line-height: 1.5;
```

**Empty State Message**: "No files in this category yet. Upload a document to store the approved version."

**Individual File Item**:
```css
display: flex;
align-items: center;
justify-content: space-between;
padding: 0.75rem;           /* 12px */
background: var(--color-bg-tertiary);
border-radius: var(--radius-md);  /* 8px */
border: 1px solid var(--color-border-light);
transition: all 0.2s ease;

&:hover {
  background: var(--color-bg-secondary);
  border-color: var(--color-border-medium);
}
```

**File Info Layout**:
```
┌──────────────────────────────────────┐
│ [📄 icon] filename.pdf        [🗑️]   │
│           2024-01-15                 │
└──────────────────────────────────────┘
```

**File Name**:
```css
font-size: 0.875rem;        /* 14px */
font-weight: 500;
color: var(--color-text-primary);
```

**File Date**:
```css
font-size: 0.75rem;         /* 12px */
color: var(--color-text-tertiary);
margin-top: 0.25rem;        /* 4px */
```

**Delete Icon**:
```css
width: 20px;
height: 20px;
color: var(--color-text-tertiary);
cursor: pointer;
transition: color 0.2s ease;

&:hover {
  color: var(--color-danger);
}
```

---

### 7.6 Text Prompts Panel (Right)

#### 7.6.1 Header Row
```css
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 1rem;        /* 16px */
```

**Title**:
```css
font-size: 1rem;            /* 16px */
font-weight: 600;
color: var(--color-text-primary);
```

**"Add prompt" Button** (Pill):
```css
background: var(--color-accent-primary);
color: var(--color-text-white);
border: none;
padding: 0.5rem 1rem;       /* 8px 16px */
border-radius: 9999px;      /* Full pill */
font-size: 0.875rem;        /* 14px */
font-weight: 500;
cursor: pointer;
transition: background 0.2s ease;

&:hover {
  background: var(--color-accent-hover);
}
```

#### 7.6.2 Prompt List

**Container**:
```css
display: flex;
flex-direction: column;
gap: 0.75rem;               /* 12px between prompts */
max-height: 360px;          /* Prevent card from growing forever */
overflow-y: auto;           /* Scroll when list is long */
```

**Empty State** (when no prompts):
```css
padding: 2rem;              /* 32px */
text-align: center;
color: var(--color-text-tertiary);
font-size: 0.875rem;        /* 14px */
line-height: 1.5;
```

**Empty State Message**: "No text prompts yet. Add one or upload a doc."

**Individual Prompt Item**:
```css
display: flex;
align-items: center;
justify-content: space-between;
padding: 0.75rem;           /* 12px */
background: var(--color-bg-tertiary);
border-radius: var(--radius-md);  /* 8px */
border: 1px solid var(--color-border-light);
transition: all 0.2s ease;

&:hover {
  background: var(--color-bg-secondary);
  border-color: var(--color-border-medium);
}
```

**Prompt Layout**:
```
┌──────────────────────────────────────────┐
│ Prompt Title              [Approved] [👁️] │
└──────────────────────────────────────────┘
```

**Prompt Title**:
```css
font-size: 0.875rem;        /* 14px */
font-weight: 500;
color: var(--color-text-primary);
flex: 1;
```

**Status Badge**:
```css
display: inline-block;
padding: 0.25rem 0.5rem;    /* 4px 8px */
background: var(--color-success);
color: white;
border-radius: var(--radius-sm);  /* 6px */
font-size: 0.75rem;         /* 12px */
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.025em;
```

**Status Variants**:
- Approved: `background: #10b981` (green)
- Draft: `background: #f59e0b` (amber)
- Archived: `background: #8b5cf6` (purple)

**View Button/Icon**:
```css
width: 20px;
height: 20px;
color: var(--color-accent-primary);
cursor: pointer;
transition: color 0.2s ease;

&:hover {
  color: var(--color-accent-hover);
}
```

---

### 7.7 Prompt View Modal

**Modal Overlay**:
```css
position: fixed;
top: 0;
left: 0;
right: 0;
bottom: 0;
background: rgba(0, 0, 0, 0.5);
display: flex;
align-items: center;
justify-content: center;
z-index: 1000;
padding: 1.5rem;           /* 24px */
```

**Modal Content**:
```css
background: var(--color-bg-primary);
border-radius: var(--radius-2xl);  /* 24px */
padding: 2rem;             /* 32px */
max-width: 600px;
width: 100%;
max-height: 80vh;
overflow-y: auto;
box-shadow: var(--shadow-lg);
position: relative;
```

**Modal Header**:
```css
display: flex;
justify-content: space-between;
align-items: flex-start;
margin-bottom: 1.5rem;     /* 24px */
```

**Modal Title**:
```css
font-size: 1.5rem;         /* 24px */
font-weight: 600;
color: var(--color-text-primary);
```

**Close Button**:
```css
width: 32px;
height: 32px;
display: flex;
align-items: center;
justify-content: center;
background: var(--color-bg-tertiary);
border-radius: 50%;
cursor: pointer;
transition: background 0.2s ease;

&:hover {
  background: var(--color-bg-secondary);
}
```

**Prompt Text Display**:
```css
font-size: 1rem;           /* 16px */
line-height: 1.6;
color: var(--color-text-secondary);
white-space: pre-wrap;     /* Preserve formatting */
margin-bottom: 1.5rem;     /* 24px - space for action buttons */
```

**Modal Actions** (Copy Button):
```css
display: flex;
justify-content: flex-end;
gap: 0.75rem;              /* 12px */
```

**Copy Prompt Button**:
```css
background: var(--color-accent-primary);
color: var(--color-text-white);
border: none;
padding: 0.5rem 1rem;      /* 8px 16px */
border-radius: var(--radius-md);  /* 8px */
font-size: 0.875rem;       /* 14px */
font-weight: 500;
cursor: pointer;
transition: background 0.2s ease;

&:hover {
  background: var(--color-accent-hover);
}
```

**Copy Button Text**: "Copy prompt"

**Purpose**: Allows users to quickly copy the prompt text to clipboard for practical use.

---

### 7.8 Upload States & Progress

#### 7.8.1 Drop Zone Loading State

**When file is uploading to SharePoint**:
```css
/* Add to drop zone when uploading */
.drop-zone.uploading {
  pointer-events: none;
  opacity: 0.6;
  border-color: var(--color-accent-primary);
}
```

**Uploading Content**:
- Show spinner icon (see section 12.3)
- Text: "Uploading..."
- Progress bar (optional):
```css
.upload-progress {
  width: 100%;
  height: 4px;
  background: var(--color-bg-tertiary);
  border-radius: 2px;
  margin-top: 1rem;
  overflow: hidden;
}

.upload-progress__bar {
  height: 100%;
  background: var(--color-accent-primary);
  transition: width 0.3s ease;
}
```

**Purpose**: Even if starting in-memory mode, this ensures the UI is ready for actual SharePoint uploads.

---

### 7.9 Error & Permission States

#### 7.9.1 Inline Error Alerts

**When upload fails (403/401/500)**:
```css
.inline-alert {
  padding: 0.75rem 1rem;     /* 12px 16px */
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid var(--color-danger);
  border-radius: var(--radius-md);  /* 8px */
  color: var(--color-danger);
  font-size: 0.875rem;       /* 14px */
  margin-top: 1rem;          /* 16px */
  display: flex;
  align-items: center;
  gap: 0.5rem;               /* 8px */
}
```

**Error Message Examples**:
- **403 Forbidden**: "You don't have permission to upload files to this category."
- **401 Unauthorized**: "Your session has expired. Please refresh the page."
- **500 Server Error**: "Upload failed. Please try again later."

**Display**: Show inline alert inside the card, below the drop zone. Non-blocking (user can still interact with other parts of the page).

#### 7.9.2 Permission Tooltips

**For disabled delete icons (non-owners/non-editors)**:
```css
/* Disabled delete icon */
.icon-button--disabled {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
```

**Tooltip**:
```css
.tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.5rem 0.75rem;   /* 8px 12px */
  background: var(--color-text-primary);
  color: var(--color-text-white);
  font-size: 0.75rem;        /* 12px */
  border-radius: var(--radius-sm);  /* 6px */
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
  margin-bottom: 0.5rem;     /* 8px */
}

.icon-button--disabled:hover .tooltip {
  opacity: 1;
}
```

**Tooltip Message**: "You don't have permission to delete."

**Purpose**: Links to the permission model (HUB_OWNERS/HUB_EDITORS) and provides clear feedback.

---

## 8. AI News Card (Detailed)

### 8.1 Card Structure
```
┌──────────────────────────────────────┐
│ AI News              [+ Add link]    │ ← Header
├──────────────────────────────────────┤
│ News Item 1                    [🗑️]  │
│ OpenAI releases GPT-5                │
│ 2024-01-15 · Exciting update...      │
├──────────────────────────────────────┤
│ News Item 2                    [🗑️]  │
│ Microsoft Copilot update             │
│ 2024-01-14 · New features...         │
└──────────────────────────────────────┘
```

### 8.2 Header Row

**Layout**:
```css
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 1.5rem;      /* 24px */
```

**Title**:
```css
font-size: 1.25rem;         /* 20px */
font-weight: 600;
color: var(--color-text-primary);
```

**"+ Add link" Button** (Pill):
```css
background: var(--color-accent-primary);
color: var(--color-text-white);
border: none;
padding: 0.5rem 1rem;       /* 8px 16px */
border-radius: 9999px;      /* Full pill */
font-size: 0.875rem;        /* 14px */
font-weight: 500;
cursor: pointer;
transition: background 0.2s ease;

&:hover {
  background: var(--color-accent-hover);
}
```

### 8.3 News List

**Container**:
```css
display: flex;
flex-direction: column;
gap: 1rem;                  /* 16px between news items */
```

**Individual News Item**:
```css
padding: 1rem;              /* 16px */
background: var(--color-bg-tertiary);
border-radius: var(--radius-md);  /* 8px */
border: 1px solid var(--color-border-light);
transition: all 0.2s ease;
position: relative;

&:hover {
  background: var(--color-bg-secondary);
  border-color: var(--color-border-medium);
}
```

**News Layout**:
```
┌────────────────────────────────┐
│ Title (clickable link)    [🗑️]│
│ Date · Note text snippet       │
└────────────────────────────────┘
```

**News Title**:
```css
font-size: 0.875rem;        /* 14px */
font-weight: 600;
color: var(--color-accent-primary);
text-decoration: none;
margin-bottom: 0.5rem;      /* 8px */
display: block;
transition: color 0.2s ease;

&:hover {
  color: var(--color-accent-hover);
  text-decoration: underline;
}
```

**Date & Note Row**:
```css
font-size: 0.75rem;         /* 12px */
color: var(--color-text-tertiary);
line-height: 1.4;
```

**Date**:
```css
font-weight: 500;
color: var(--color-text-secondary);
```

**Separator** (·):
```css
margin: 0 0.5rem;           /* 8px */
color: var(--color-text-tertiary);
```

**Note Text**:
```css
display: inline;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
max-width: 200px;           /* Truncate long notes */
```

**Delete Icon**:
```css
position: absolute;
top: 1rem;                  /* 16px */
right: 1rem;                /* 16px */
width: 20px;
height: 20px;
color: var(--color-text-tertiary);
cursor: pointer;
transition: color 0.2s ease;

&:hover {
  color: var(--color-danger);
}
```

### 8.4 Empty State

**When no news items exist**:
```css
padding: 2rem;              /* 32px */
text-align: center;
color: var(--color-text-tertiary);
font-size: 0.875rem;        /* 14px */
line-height: 1.5;
```

**Message**: "No AI news yet. Add the latest OpenAI/Microsoft/Qlik items."

---

## 9. Interactive Elements & States

### 9.1 Button Styles

#### Primary Button (Pill)
```css
background: var(--color-accent-primary);
color: var(--color-text-white);
border: none;
padding: 0.625rem 1.25rem;  /* 10px 20px */
border-radius: 9999px;
font-size: 0.875rem;        /* 14px */
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;

&:hover {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

&:active {
  transform: translateY(0);
}

&:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

#### Ghost Button (Pill)
```css
background: transparent;
color: var(--color-text-primary);
border: 1px solid var(--color-border-medium);
padding: 0.625rem 1.25rem;  /* 10px 20px */
border-radius: 9999px;
font-size: 0.875rem;        /* 14px */
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;

&:hover {
  background: var(--color-bg-tertiary);
  border-color: var(--color-border-dark);
}

&:active {
  background: var(--color-bg-secondary);
}
```

#### Danger Button (for confirmations)
```css
background: var(--color-danger);
color: var(--color-text-white);
border: none;
padding: 0.625rem 1.25rem;
border-radius: 9999px;
font-size: 0.875rem;
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;

&:hover {
  background: #dc2626;      /* Darker red */
}
```

### 9.2 Icon Buttons

**Standard Icon Button** (e.g., delete, view):
```css
width: 32px;
height: 32px;
display: inline-flex;
align-items: center;
justify-content: center;
background: transparent;
border: none;
border-radius: 50%;
cursor: pointer;
color: var(--color-text-tertiary);
transition: all 0.2s ease;

&:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

/* Delete icon variant */
&.delete:hover {
  background: rgba(239, 68, 68, 0.1);
  color: var(--color-danger);
}
```

### 9.3 Form Inputs

**Text Input**:
```css
width: 100%;
padding: 0.75rem 1rem;      /* 12px 16px */
border: 1px solid var(--color-border-medium);
border-radius: var(--radius-md);  /* 8px */
font-size: 0.875rem;        /* 14px */
color: var(--color-text-primary);
background: var(--color-bg-primary);
transition: all 0.2s ease;

&:focus {
  outline: none;
  border-color: var(--color-accent-primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

&::placeholder {
  color: var(--color-text-tertiary);
}
```

**Textarea**:
```css
/* Same as text input, plus: */
min-height: 120px;
resize: vertical;
font-family: var(--font-primary);
line-height: 1.5;
```

### 9.4 Confirmation Dialog/Modal

**Style**: Similar to Prompt View Modal (see section 7.7)

**Actions Layout**:
```css
display: flex;
justify-content: flex-end;
gap: 0.75rem;               /* 12px */
margin-top: 1.5rem;         /* 24px */
```

---

## 10. Responsive Design

### 10.1 Breakpoints
```css
/* Mobile */
@media (max-width: 767px) { ... }

/* Tablet and up */
@media (min-width: 768px) { ... }

/* Desktop */
@media (min-width: 1024px) { ... }

/* Large desktop */
@media (min-width: 1280px) { ... }
```

### 10.2 Mobile Adaptations (<768px)

#### Hero Section
```css
/* Stack left and right sides */
flex-direction: column;
gap: 1.5rem;                /* 24px */
padding-top: 3rem;          /* 48px - reduced */

/* Title size */
font-size: 2.5rem;          /* 40px */

/* Description */
max-width: 100%;            /* Full width */
```

#### Content Cards
```css
/* Stack cards vertically */
flex-direction: column;

/* Each card full width */
.prompt-space-card,
.ai-news-card {
  width: 100%;
  flex: none;
}
```

#### Prompt Space Card - Internal Panels
```css
/* Stack upload and text prompts panels */
flex-direction: column;
```

#### Category Chips
```css
/* Horizontal scroll */
overflow-x: auto;
flex-wrap: nowrap;

/* Show scrollbar hint */
&::-webkit-scrollbar {
  height: 6px;
}
```

#### Drop Zone
```css
/* Full width, less padding */
padding: 1.5rem;            /* 24px */
```

#### Mobile Accordion for Panels

**On mobile only**, collapse the two panels (Upload and Text Prompts) into an accordion to save space:

```css
@media (max-width: 768px) {
  .prompt-space__panels {
    flex-direction: column;
  }

  /* Accordion implementation */
  .panel-accordion__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;             /* 16px */
    background: var(--color-bg-tertiary);
    border-radius: var(--radius-md);  /* 8px */
    cursor: pointer;
    margin-bottom: 0.5rem;     /* 8px */
  }

  .panel-accordion__content {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .panel-accordion__content.open {
    max-height: 1000px;        /* Large enough for content */
  }
}
```

**Accordion Headers**:
- **[Files]** - Opens upload panel
- **[Text prompts]** - Opens text prompts panel

**Default State**: First panel open ("Files")

**Purpose**: Makes mobile UI easier to navigate by showing one panel at a time.

### 10.3 Tablet (768px - 1023px)

**Use desktop layout**, but with adjusted spacing:
```css
/* Container padding */
padding: 0 2rem;            /* 32px */

/* Card proportions may adjust slightly */
.prompt-space-card {
  flex: 0 0 60%;
}
.ai-news-card {
  flex: 0 0 calc(40% - 1.5rem);
}
```

---

## 11. Icons & Visual Assets

### 11.1 Required Icons

**Icon Library Recommendation**: Use a lightweight icon library like [Lucide Icons](https://lucide.dev/) or [Heroicons](https://heroicons.com/)

**Icons Needed**:
1. **Upload** (cloud-upload or upload-cloud) - Drop zone
2. **File/Document** (file-text) - File list items
3. **Delete/Trash** (trash-2 or x) - Delete actions
4. **Eye/View** (eye) - View prompt button
5. **Close/X** (x) - Modal close, chip delete
6. **Plus** (+) - Add buttons
7. **Link** (link or external-link) - News item links
8. **Calendar** (calendar) - Date indicators (optional)

**Icon Sizing**:
- Small icons (chips, inline): `14px`
- Medium icons (buttons, lists): `20px`
- Large icons (drop zone, empty states): `32-48px`

### 11.2 Icon Style
```css
/* Base icon style */
.icon {
  display: inline-block;
  width: 20px;
  height: 20px;
  stroke-width: 2;
  stroke: currentColor;
  fill: none;
}
```

---

## 12. Animations & Transitions

### 12.1 Standard Transitions
```css
/* Hover effects */
transition: all 0.2s ease;

/* Color changes only */
transition: color 0.2s ease;

/* Transform effects */
transition: transform 0.2s ease;
```

### 12.2 Modal Animations

**Fade in overlay**:
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-overlay {
  animation: fadeIn 0.2s ease;
}
```

**Slide up modal content**:
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-content {
  animation: slideUp 0.3s ease;
}
```

### 12.3 Loading States

**Spinner** (for file uploads, API calls):
```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border-light);
  border-top-color: var(--color-accent-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
```

**Skeleton loader** (for content loading):
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.skeleton {
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  animation: pulse 2s ease-in-out infinite;
}
```

---

## 13. Accessibility Considerations

### 13.1 Focus States
```css
/* Visible focus ring */
*:focus-visible {
  outline: 2px solid var(--color-accent-primary);
  outline-offset: 2px;
}

/* Remove default outline */
*:focus {
  outline: none;
}
```

### 13.2 Color Contrast

**WCAG AA Compliance**:
- Text on background: minimum 4.5:1 ratio
- Large text (18px+): minimum 3:1 ratio
- Interactive elements: minimum 3:1 ratio

**Tested Combinations**:
- Primary text (#111827) on white (#ffffff): 15.8:1 ✓
- Secondary text (#6b7280) on white: 5.7:1 ✓
- Tertiary text (#9ca3af) on white: 3.6:1 ✓
- Links (#3b82f6) on white: 4.6:1 ✓

### 13.3 Screen Reader Support

**ARIA Labels**:
```html
<!-- Example: Delete button -->
<button aria-label="Delete file: document.pdf">
  <icon>trash</icon>
</button>

<!-- Example: Modal -->
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  ...
</div>

<!-- Example: Status badge -->
<span role="status" aria-label="Status: Approved">Approved</span>
```

**Semantic HTML**:
- Use `<button>` for clickable actions (not `<div>`)
- Use `<a>` for navigation links
- Use proper heading hierarchy (`<h1>`, `<h2>`, `<h3>`)
- Use `<main>`, `<nav>`, `<section>` for structure

### 13.4 Keyboard Navigation

**Tab Order**:
1. Hero section (if interactive)
2. Prompt Space: New category button → Category chips → Upload area → File list items → Add prompt button → Prompt list items
3. AI News: Add link button → News list items

**Keyboard Shortcuts** (optional):
- `Esc` - Close modal
- `Tab` - Navigate forward
- `Shift+Tab` - Navigate backward
- `Enter/Space` - Activate buttons
- Arrow keys - Navigate within lists (optional enhancement)

---

## 14. CSS Architecture

### 14.1 Suggested File Structure
```
/styles
├── variables.css       # CSS custom properties (colors, spacing, etc.)
├── reset.css          # CSS reset/normalize
├── typography.css     # Font styles, heading styles
├── components/
│   ├── buttons.css    # Button variants
│   ├── cards.css      # Card styles
│   ├── chips.css      # Category chip styles
│   ├── modal.css      # Modal/dialog styles
│   ├── forms.css      # Input, textarea styles
│   └── lists.css      # File list, prompt list, news list
├── layout.css         # Hero, container, grid/flex layouts
└── main.css           # Import all styles
```

### 14.2 Class Naming Convention

**BEM (Block Element Modifier)** approach:

```css
/* Block */
.prompt-space { ... }

/* Element */
.prompt-space__header { ... }
.prompt-space__category-chips { ... }
.prompt-space__upload-panel { ... }

/* Modifier */
.category-chip--active { ... }
.button--ghost { ... }
.button--danger { ... }
```

**Utility Classes** (optional):
```css
.text-primary { color: var(--color-text-primary); }
.text-secondary { color: var(--color-text-secondary); }
.mt-lg { margin-top: var(--space-lg); }
.rounded-pill { border-radius: 9999px; }
```

### 14.3 CSS Custom Properties (Variables)

**Define in `:root`**:
```css
:root {
  /* Colors */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f5f5f6;
  /* ... (all variables from section 2) */

  /* Spacing */
  --space-xs: 0.25rem;
  /* ... (all spacing from section 4.1) */

  /* Typography */
  --font-primary: -apple-system, BlinkMacSystemFont, ...;
  /* ... */

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  /* ... */
}
```

---

## 15. Component Examples (HTML Structure)

### 15.1 Hero Section
```html
<section class="hero">
  <div class="hero__container">
    <div class="hero__left">
      <span class="badge">AI Enablement Hub</span>
      <h1 class="hero__title">AI Enablement Hub</h1>
    </div>
    <div class="hero__right">
      <p class="hero__description">
        Organise approved prompts, training material, and AI news for enablement.
      </p>
    </div>
  </div>
</section>
```

### 15.2 Prompt Space Card
```html
<div class="card prompt-space">
  <!-- Header -->
  <div class="prompt-space__header">
    <h2 class="prompt-space__title">Prompt Space</h2>
    <button class="button button--ghost button--pill">
      + New category
    </button>
  </div>

  <!-- Category chips -->
  <div class="prompt-space__category-chips">
    <div class="category-chip category-chip--active">
      Sales Enablement
    </div>
    <div class="category-chip">
      Partner
      <span class="category-chip__delete" aria-label="Delete category">×</span>
    </div>
    <div class="category-chip">
      MindTickle
      <span class="category-chip__delete" aria-label="Delete category">×</span>
    </div>
  </div>

  <!-- Two panels -->
  <div class="prompt-space__panels">
    <!-- Upload panel -->
    <div class="upload-panel">
      <div class="drop-zone">
        <svg class="drop-zone__icon"><!-- upload icon --></svg>
        <p class="drop-zone__text">Drop .doc, .docx or .pdf here</p>
        <p class="drop-zone__subtext">or click to browse</p>
      </div>

      <!-- File list -->
      <div class="file-list">
        <div class="file-item">
          <div class="file-item__info">
            <svg class="file-item__icon"><!-- file icon --></svg>
            <div>
              <div class="file-item__name">document.pdf</div>
              <div class="file-item__date">2024-01-15</div>
            </div>
          </div>
          <button class="icon-button icon-button--delete" aria-label="Delete file">
            <svg><!-- trash icon --></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Text prompts panel -->
    <div class="prompts-panel">
      <div class="prompts-panel__header">
        <h3 class="prompts-panel__title">Text prompts</h3>
        <button class="button button--primary button--pill">Add prompt</button>
      </div>

      <!-- Prompt list -->
      <div class="prompt-list">
        <div class="prompt-item">
          <span class="prompt-item__title">Sales call opener</span>
          <span class="badge badge--success">Approved</span>
          <button class="icon-button" aria-label="View prompt">
            <svg><!-- eye icon --></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 15.3 AI News Card
```html
<div class="card ai-news">
  <!-- Header -->
  <div class="ai-news__header">
    <h2 class="ai-news__title">AI News</h2>
    <button class="button button--primary button--pill">+ Add link</button>
  </div>

  <!-- News list -->
  <div class="news-list">
    <div class="news-item">
      <a href="https://..." class="news-item__title" target="_blank">
        OpenAI releases GPT-5
      </a>
      <div class="news-item__meta">
        <span class="news-item__date">2024-01-15</span>
        <span class="news-item__separator">·</span>
        <span class="news-item__note">Exciting update from OpenAI...</span>
      </div>
      <button class="icon-button icon-button--delete" aria-label="Delete news item">
        <svg><!-- trash icon --></svg>
      </button>
    </div>
  </div>

  <!-- Empty state (when no items) -->
  <div class="empty-state">
    <p>No AI news yet. Add the latest OpenAI/Microsoft/Qlik items.</p>
  </div>
</div>
```

### 15.4 Modal (Prompt View)
```html
<div class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <div class="modal-content">
    <div class="modal__header">
      <h3 id="modal-title" class="modal__title">Sales call opener</h3>
      <button class="icon-button modal__close" aria-label="Close modal">
        <svg><!-- x icon --></svg>
      </button>
    </div>
    <div class="modal__body">
      <p class="prompt-text">
        You are a sales assistant. Help me create an engaging opener for...
      </p>
    </div>
  </div>
</div>
```

---

## 16. Implementation Checklist

### 16.1 Setup
- [ ] Create HTML structure with semantic elements
- [ ] Set up CSS file structure (variables, components, layout)
- [ ] Include icon library (Lucide/Heroicons CDN or local)
- [ ] Define CSS custom properties (colors, spacing, typography)

### 16.2 Hero Section
- [ ] Implement hero layout (left badge/title, right description)
- [ ] Style badge with proper colors and border-radius
- [ ] Ensure responsive stacking on mobile

### 16.3 Prompt Space Card
- [ ] Create card container with proper shadow and border
- [ ] Implement top bar with title and "New category" button
- [ ] Build horizontal scrollable category chips
- [ ] Add active state styling for "Sales Enablement" chip
- [ ] Implement two-panel layout (upload left, prompts right)
- [ ] Style drop zone with dashed border and hover states
- [ ] Build file list with name, date, and delete icon
- [ ] Style text prompts panel with header and "Add prompt" button
- [ ] Build prompt list with status badges and view icons
- [ ] Create modal for viewing full prompt text

### 16.4 AI News Card
- [ ] Create card with consistent styling
- [ ] Implement header with "Add link" button
- [ ] Build news list with clickable titles
- [ ] Style date/note metadata row
- [ ] Add delete icons with hover states
- [ ] Implement empty state message

### 16.5 Interactive Elements
- [ ] Style all button variants (primary, ghost, danger)
- [ ] Implement hover and active states for all clickable elements
- [ ] Add focus-visible styles for keyboard navigation
- [ ] Create confirmation dialogs for destructive actions

### 16.6 Responsive Design
- [ ] Test layout at all breakpoints (mobile, tablet, desktop)
- [ ] Ensure cards stack properly on mobile
- [ ] Verify horizontal scroll works for category chips on small screens
- [ ] Test modal display on mobile devices

### 16.7 Accessibility
- [ ] Add ARIA labels to icon buttons
- [ ] Ensure proper heading hierarchy
- [ ] Test keyboard navigation (Tab, Enter, Esc)
- [ ] Verify color contrast meets WCAG AA standards
- [ ] Test with screen reader (NVDA, JAWS, or VoiceOver)

### 16.8 Polish
- [ ] Add smooth transitions to interactive elements
- [ ] Implement loading states (spinners, skeletons)
- [ ] Add success/error message styling
- [ ] Test in multiple browsers (Chrome, Firefox, Edge, Safari)
- [ ] Optimize for performance (minimize CSS, lazy load if needed)

---

## 17. Design Tokens (Quick Reference)

```css
/* Colors */
--bg-page: #f5f5f6
--bg-card: #ffffff
--border: #e5e7eb
--text-primary: #111827
--text-secondary: #6b7280
--accent: #3b82f6
--success: #10b981
--danger: #ef4444

/* Spacing */
--space-sm: 8px
--space-md: 16px
--space-lg: 24px
--space-xl: 32px
--space-2xl: 48px

/* Border Radius */
--radius-pill: 9999px
--radius-card: 24px
--radius-chip: 12px
--radius-button: 8px

/* Shadows */
--shadow-card: 0 1px 2px rgba(0,0,0,0.05)
--shadow-hover: 0 4px 6px rgba(0,0,0,0.1)

/* Typography */
--font-hero: 60px / bold
--font-card-title: 20px / 600
--font-body: 16px / 400
--font-small: 14px / 400
```

---

## 18. Date Format Specification

**All dates must be displayed in UK format**: `DD MMM YYYY`

**Examples**:
- `02 Nov 2025`
- `15 Jan 2024`
- `23 Dec 2025`

**Implementation**:
```javascript
// JavaScript date formatting function
function formatDateUK(date) {
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return new Intl.DateTimeFormat('en-GB', options).format(date);
}

// Example usage:
const date = new Date('2025-11-02');
console.log(formatDateUK(date)); // Output: "02 Nov 2025"
```

**Locations**:
- File dates in file list (Upload Panel)
- AI News dates in news list
- Any date metadata displayed in the UI

**Reason**: UK-based team and audience.

---

## 19. Theme Isolation (SharePoint Compatibility)

**Root Class Scoping**: To avoid clashes with SharePoint's global styles, scope all application styles to a root class.

**Root Container**:
```html
<div class="ai-hub">
  <!-- Entire application goes here -->
</div>
```

**CSS Scoping**:
```css
/* Scope all styles to .ai-hub */
.ai-hub {
  /* Base variables */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f5f5f6;
  /* ... (all variables) */
}

/* All component styles scoped */
.ai-hub .hero { ... }
.ai-hub .card { ... }
.ai-hub .button { ... }
/* etc. */
```

**Purpose**:
- Prevents SharePoint's default styles from overriding custom button, card, and text styles
- Ensures the modern SaaS design remains intact when embedded in SharePoint pages
- Allows the application to be safely dropped into various SharePoint environments without style conflicts

**Implementation Strategy**:
1. Wrap the entire application HTML in `<div class="ai-hub">...</div>`
2. Prefix all CSS selectors with `.ai-hub`
3. Define all CSS custom properties within the `.ai-hub` selector
4. Test in SharePoint environment to verify style isolation

---

## 20. Notes for Developers

### 18.1 SharePoint Integration Considerations
- **No SharePoint UI**: This design intentionally avoids SharePoint's default styling to create a modern, standalone experience
- **Embedding**: When embedding in SharePoint, wrap the entire app in a container div to isolate styles
- **CSS Scope**: Consider using CSS modules or scoped styles to prevent conflicts with SharePoint's global styles
- **SPFx Compatibility**: If wrapping in SPFx later, ensure all styles use relative units and avoid fixed positioning conflicts

### 18.2 Performance Tips
- Use CSS containment for cards: `contain: layout style paint`
- Lazy load icons or use icon sprites to reduce requests
- Consider `content-visibility: auto` for long lists
- Use `will-change` sparingly for animations

### 18.3 Browser Support
- Target modern browsers (last 2 versions)
- Use autoprefixer for vendor prefixes
- Test flexbox and grid layouts thoroughly
- Provide fallbacks for CSS custom properties if supporting IE11 (though unlikely for M365 environment)

### 18.4 Future Enhancements
- Dark mode support (add CSS custom properties for dark theme)
- Additional card layouts (3-column for larger screens)
- Advanced animations (page transitions, skeleton loaders)
- Drag-and-drop reordering of prompts/news items

---

**Document Version**: 1.0
**Last Updated**: 2025-11-02
**Author**: AI Enablement Design Team
**Status**: Final - Ready for Implementation

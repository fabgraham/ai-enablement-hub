# AI Enablement Hub - Implementation Tasks

This document outlines the step-by-step implementation tasks for building the AI Enablement Hub. Complete tasks in order for best results.

---

## 1. Page Shell

Build the foundational single-page layout:

### Requirements:
- **Hero section at the top**:
  - Badge + H1 + description
  - SaaS-style design (clean, modern, generous spacing)
  - Center container with max-width ~1180px
  - Follow design specifications from DESIGN.md Section 5

- **Content section**:
  - Two cards in a flex row
  - **Prompt Space card**: 65% width
  - **AI News card**: 35% width
  - Gap: 24px between cards

- **Root wrapper**:
  - Wrap entire application in `<div class="ai-hub">...</div>`
  - Purpose: Avoid SharePoint style collisions
  - All CSS must be scoped to `.ai-hub` class

- **Styling**:
  - Page background: `#f5f5f6`
  - White cards: `#ffffff`
  - Card padding: `24px`
  - Card border-radius: `24px`
  - Soft shadow and light border (`#e5e7eb`)

### Deliverable:
✅ Complete HTML structure with hero + two-card layout
✅ CSS scoped to `.ai-hub` with all design tokens applied
✅ Responsive layout (stacks on mobile <768px)

---

## 2. Initial In-Memory State

Define the application state structure for local development and testing:

### Requirements:
```javascript
const state = {
  currentUser: "{{inject from SP later}}",  // Placeholder for SharePoint context
  categories: [
    { id: "sales", name: "Sales Enablement", protected: true }
  ],
  filesByCategory: {
    sales: []
  },
  promptsByCategory: {
    sales: []
  },
  newsItems: []
};
```

### Key Points:
- **Must work fully with in-memory state** (no SharePoint required)
- Enables local IDE testing without SharePoint connection
- All CRUD operations update this state object
- UI re-renders based on state changes

### Deliverable:
✅ State object defined and initialized
✅ Page renders correctly with empty state
✅ No errors when SharePoint is not present

---

## 3. Prompt Space – Categories

Implement category management functionality:

### Requirements:

#### Display Categories:
- Render categories as **horizontal chip pills** (scrollable)
- Active chip = currently selected category
- Default: "Sales Enablement" is active on load
- Chip styling: pill-shaped, 12px border-radius, light background
- See DESIGN.md Section 7.3 for styling details

#### Add New Category:
- **"+ New category" ghost pill button** in card header (top-right)
- On click:
  1. Show prompt/modal for category name input
  2. Validate: name required, no duplicates
  3. Push to `state.categories`: `{ id: generateId(), name, protected: false }`
  4. Create empty entries: `filesByCategory[newId] = []`, `promptsByCategory[newId] = []`
  5. Add comment: `// TODO: call SP to create folder in AI-Prompt-Files`

#### Delete Category:
- **Permission check**: Only allow delete if `isOwner(state.currentUser)` is true
- If not owner, **do not show the delete icon**
- If category is **not protected**, show small **delete icon (×)** on chip
- "Sales Enablement" should NOT show delete icon (protected: true)
- On delete click:
  1. Show confirmation dialog: "Are you sure you want to delete [Category Name]? This will remove all associated files and prompts."
  2. If confirmed:
     - Remove from `state.categories`
     - Delete from `filesByCategory` and `promptsByCategory`
  3. Add comment: `// TODO: call SP to delete folder and cascade delete prompts`

### Deliverable:
✅ Category chips render and scroll horizontally
✅ Active category highlights correctly
✅ Add category modal/form works
✅ Delete category (non-protected) with confirmation works
✅ Comments added for SharePoint integration

---

## 4. Prompt Space – File Upload Panel

Implement file upload functionality:

### Requirements:

#### Drop Zone:
- Display drop zone with:
  - Icon (upload cloud icon)
  - Main text: "Drop .doc, .docx or .pdf here"
  - Subtext: "or click to browse"
- Accept **multiple files**, but **only allow .doc, .docx, .pdf**
- **File validation**:
  - Check file extension: `.doc`, `.docx`, `.pdf` only
  - Reject other file types and show inline message: **"Only Word/PDF files are allowed."**
  - Check file size: If > 10 MB, do not upload and show inline message: **"File too large to store here. Upload to the SharePoint library directly."**
- Styling: dashed border, hover state changes (see DESIGN.md Section 7.5.1)

#### File Upload Process:
1. On drop/select:
   - **Validate file type** (must be .doc, .docx, or .pdf)
   - **Validate file size** (must be ≤ 10 MB)
   - If validation fails, show inline error message and abort upload
   - If validation passes, add entries to `filesByCategory[currentCategoryId]`:
     ```javascript
     {
       id: generateId(),
       name: file.name,
       uploadedAt: new Date(),
       uploadedBy: state.currentUser,
       fileUrl: null  // Will be set after SP upload
     }
     ```
2. Show **uploading state**:
   - Disable drop zone (pointer-events: none, opacity: 0.6)
   - Show spinner icon
   - Display text: "Uploading..."
3. Add comment:
   ```javascript
   // TODO: POST to /_api/web/GetFolderByServerRelativeUrl('...')/Files/add(...)
   // Set fileUrl from response: response.d.ServerRelativeUrl
   ```

#### File List:
- Render file list below drop zone
- **Max-height: 300px**, scrollable (overflow-y: auto)
- Each file item shows:
  - File icon
  - File name
  - Upload date (UK format: DD MMM YYYY)
  - Delete icon (only for owners/editors)
- On delete:
  1. Show confirmation: "Delete [filename]?"
  2. If confirmed, remove from `filesByCategory`
  3. Add comment: `// TODO: call SP to recycle file and delete matching AI-Prompts item`

#### Empty State:
- When no files in category, display:
  - **"No files in this category yet. Upload a document to store the approved version."**

### Deliverable:
✅ Drop zone with drag-and-drop and click-to-browse
✅ File upload adds to state (in-memory mode)
✅ Uploading state displays correctly
✅ File list renders with scroll
✅ Delete file with confirmation works
✅ Empty state message displays
✅ Comments added for SharePoint integration

---

## 5. Prompt Space – Text Prompts Panel

Implement text-only prompt management:

### Requirements:

#### Header:
- Title: "Text prompts"
- **"Add prompt" primary pill button** (right side)

#### Add Prompt Modal:
- On "Add prompt" click, open modal with fields:
  - **Title** (required, single line)
  - **Prompt text** (required, multiline textarea, min-height: 120px)
  - **Category** (pre-filled from currently selected category, read-only)
  - **Status** (hidden field, preset to "approved")
- On save:
  1. Validate: title and prompt text required
  2. Push to `promptsByCategory[currentCategoryId]`:
     ```javascript
     {
       id: generateId(),
       title: formData.title,
       text: formData.promptText,
       status: 'approved',
       category: currentCategoryName,
       lastReviewed: new Date(),
       owner: state.currentUser
     }
     ```
  3. Add comment: `// TODO: POST to /_api/web/lists/getbytitle('AI-Prompts')/items`

#### Prompt List:
- **Max-height: 360px**, scrollable
- Each prompt item shows:
  - **Prompt title**
  - **Status badge** (green pill: "APPROVED")
  - **View icon (eye)** - all users can view
  - **Delete icon (trash)** - only owners/editors
- Styling: See DESIGN.md Section 7.6.2

#### View Prompt Modal:
- On view icon click, open modal showing:
  - **Modal title**: Prompt title
  - **Prompt text**: Full text with preserved formatting (white-space: pre-wrap)
  - **"Copy prompt" button**: Copies prompt text to clipboard
  - **Close button (×)**: Closes modal
- See DESIGN.md Section 7.7 for modal styling

#### Delete Prompt:
- On delete icon click:
  1. Show confirmation: "Delete prompt '[title]'?"
  2. If confirmed, remove from `promptsByCategory`
  3. Add comment: `// TODO: DELETE /_api/web/lists/getbytitle('AI-Prompts')/items({id})`

#### Empty State:
- When no prompts in category:
  - **"No text prompts yet. Add one or upload a doc."**

### Deliverable:
✅ Add prompt modal with form validation
✅ Prompts save to state with correct fields
✅ Prompt list renders with scroll and status badges
✅ View prompt modal with copy-to-clipboard functionality
✅ Delete prompt with confirmation works
✅ Empty state message displays
✅ Comments added for SharePoint integration

---

## 6. AI News Card

Implement AI news management functionality:

### Requirements:

#### Card Header:
- Title: "AI News"
- **"+ Add link" primary pill button**

#### Add News Modal/Form:
- On "+ Add link" click, show modal/inline form with fields:
  - **Title** (required, single line)
  - **URL** (required, validate URL format)
  - **Note** (optional, multiline)
  - **Date** (auto-filled with today's date, UK format: DD MMM YYYY)
- On save:
  1. Validate: title and URL required
  2. Push to `state.newsItems` (prepend to array for newest first):
     ```javascript
     {
       id: generateId(),
       title: formData.title,
       url: formData.url,
       note: formData.note,
       date: new Date(),
       addedBy: state.currentUser
     }
     ```
  3. Add comment: `// TODO: POST to /_api/web/lists/getbytitle('AI-News')/items`

#### News List:
- Each news item shows:
  - **Title** (as clickable link, opens in new tab: `target="_blank"`)
  - **Date · Note** (date in UK format, note truncated to ~200px max-width)
  - **Delete icon (trash)** - only owners/editors, positioned top-right
- Styling: See DESIGN.md Section 8.3
- Sort: Newest first (by date descending)

#### Delete News:
- On delete icon click:
  1. Show confirmation: "Delete news item '[title]'?"
  2. If confirmed, remove from `state.newsItems`
  3. Add comment: `// TODO: POST /_api/web/lists/getbytitle('AI-News')/items({id})/recycle`

#### Empty State:
- When no news items:
  - **"No AI news yet. Add the latest OpenAI/Microsoft/Qlik items."**

### Deliverable:
✅ Add news modal with URL validation
✅ News items save to state and display newest first
✅ News list renders with clickable links
✅ Dates display in UK format (DD MMM YYYY)
✅ Delete news with confirmation works
✅ Empty state message displays
✅ Comments added for SharePoint integration

---

## 7. Permissions (Front-End)

Implement permission checking for UI display:

### Requirements:

#### Permission Helper:
```javascript
// Permissions configuration
const HUB_OWNERS = ["fabricio@company.com"]; // TODO: replace with SP group check
const HUB_EDITORS = []; // TODO: populate from SP group or list

// Permission checker functions
function isOwner(user) {
  return HUB_OWNERS.includes(user);
}

function isEditor(user) {
  return isOwner(user) || HUB_EDITORS.includes(user);
}

function canDelete(user) {
  return isEditor(user); // Editors and owners can delete
}
```

#### Apply Permissions to UI:

**Delete Permission Rules**:
- **Category delete = owners only**
- **File delete = owners and editors**
- **Prompt delete = owners and editors**
- **News delete = owners and editors**

**Implementation**:
- **Hide delete buttons** if user is not owner/editor:
  - Category delete icon (×) - check `isOwner()`, show only if true
  - File delete icon - check `isEditor()`, show only if true
  - Prompt delete icon - check `isEditor()`, show only if true
  - News delete icon - check `isEditor()`, show only if true
- **Show delete buttons** with disabled state + tooltip if needed:
  - Tooltip message: "You don't have permission to delete."

#### Error Handling:
- Even if UI hides buttons, **still handle SharePoint errors**:
  ```javascript
  try {
    // Attempt delete action
  } catch (error) {
    if (error.status === 403) {
      showInlineAlert("You don't have permission to perform this action.");
    } else if (error.status === 401) {
      showInlineAlert("Your session has expired. Please refresh the page.");
    } else {
      showInlineAlert("An error occurred. Please try again.");
    }
  }
  ```
- Display **inline alerts** inside the card (not browser alerts)
- See DESIGN.md Section 7.9 for error alert styling

### Deliverable:
✅ Permission helper functions implemented
✅ Delete buttons conditionally rendered based on user role
✅ Tooltips for disabled actions (optional)
✅ Error handling with inline alerts for 403/401 responses
✅ Comments added for future SharePoint group integration

---

## 8. SharePoint Integration Placeholders

Prepare for SharePoint REST API integration:

### Requirements:

#### Constants Definition:
```javascript
// SharePoint configuration
const SP_BASE = "https://{tenant}.sharepoint.com/sites/{site}"; // TODO: Replace with actual URL
const LIBRARY_NAME = "AI-Prompt-Files";
const PROMPTS_LIST = "AI-Prompts";
const NEWS_LIST = "AI-News";

// Helper to get request digest for POST/DELETE operations
async function getRequestDigest() {
  /*
   * If running inside SharePoint page, read __REQUESTDIGEST from the DOM.
   * If not present (local dev or non-SharePoint environment), skip and keep stubs.
   *
   * NOTE: When implementing real SharePoint calls, you can also fetch a new digest:
   * POST /_api/contextinfo
   * Returns: { d: { GetContextWebInformation: { FormDigestValue: '...' } } }
   */
  return document.getElementById('__REQUESTDIGEST')?.value || '';
}
```

#### Stub Functions:

Create stub functions for all SharePoint operations with TODO comments:

```javascript
// ============================================
// SharePoint REST API Integration Stubs
// ============================================

// --- CATEGORIES ---
async function spCreateCategoryFolder(categoryName) {
  /*
   * TODO: Create folder in AI-Prompt-Files library
   * POST /_api/web/folders
   * Body: { __metadata: { type: 'SP.Folder' }, ServerRelativeUrl: `/sites/site/${LIBRARY_NAME}/${categoryName}` }
   * Alternative: pnp.sp.web.folders.add(`${LIBRARY_NAME}/${categoryName}`)
   */
  console.log(`[STUB] Create folder: ${categoryName}`);
}

async function spDeleteCategoryFolder(categoryName) {
  /*
   * TODO: Delete folder from AI-Prompt-Files library
   * POST /_api/web/GetFolderByServerRelativeUrl('...')/recycle
   * Alternative: pnp.sp.web.getFolderByServerRelativeUrl('...').recycle()
   */
  console.log(`[STUB] Delete folder: ${categoryName}`);
}

// --- FILES ---
async function spUploadFile(file, categoryName) {
  /*
   * TODO: Upload file to category folder
   * POST /_api/web/GetFolderByServerRelativeUrl('...')/Files/add(url='filename',overwrite=true)
   * Headers: { 'X-RequestDigest': digest }
   * Body: file ArrayBuffer
   * Returns: { d: { ServerRelativeUrl: '...' } }
   * Alternative: pnp.sp.web.getFolderByServerRelativeUrl('...').files.add(file.name, file, true)
   */
  console.log(`[STUB] Upload file: ${file.name} to ${categoryName}`);
  return { fileUrl: `/sites/site/${LIBRARY_NAME}/${categoryName}/${file.name}` };
}

async function spDeleteFile(fileUrl) {
  /*
   * TODO: Delete file from library
   * POST /_api/web/GetFileByServerRelativeUrl('...')/recycle
   * Alternative: pnp.sp.web.getFileByServerRelativeUrl('...').recycle()
   */
  console.log(`[STUB] Delete file: ${fileUrl}`);
}

// --- PROMPTS ---
async function spCreatePrompt(promptData) {
  /*
   * TODO: Create item in AI-Prompts list
   * POST /_api/web/lists/getbytitle('AI-Prompts')/items
   * Headers: { 'Accept': 'application/json;odata=verbose', 'Content-Type': 'application/json;odata=verbose', 'X-RequestDigest': digest }
   * Body: { __metadata: { type: 'SP.Data.AI-PromptsListItem' }, Title: '...', Category: '...', PromptText: '...', Status: 'approved', ... }
   * Alternative: pnp.sp.web.lists.getByTitle('AI-Prompts').items.add({ Title: '...', ... })
   */
  console.log(`[STUB] Create prompt: ${promptData.title}`);
}

async function spDeletePrompt(itemId) {
  /*
   * TODO: Delete item from AI-Prompts list
   * POST /_api/web/lists/getbytitle('AI-Prompts')/items({id})/recycle
   * Alternative: pnp.sp.web.lists.getByTitle('AI-Prompts').items.getById(itemId).recycle()
   */
  console.log(`[STUB] Delete prompt: ${itemId}`);
}

async function spLoadPrompts() {
  /*
   * TODO: Load all approved prompts from AI-Prompts list
   * GET /_api/web/lists/getbytitle('AI-Prompts')/items?$filter=Status eq 'approved'&$select=Id,Title,Category,PromptText,Status,FileUrl,Owner,LastReviewed
   * Alternative: pnp.sp.web.lists.getByTitle('AI-Prompts').items.filter("Status eq 'approved'").get()
   */
  console.log(`[STUB] Load prompts from SharePoint`);
  return [];
}

// --- NEWS ---
async function spCreateNews(newsData) {
  /*
   * TODO: Create item in AI-News list
   * POST /_api/web/lists/getbytitle('AI-News')/items
   * Body: { __metadata: { type: 'SP.Data.AI-NewsListItem' }, Title: '...', Link: { Url: '...', Description: '...' }, Note: '...', Date: '...' }
   * Alternative: pnp.sp.web.lists.getByTitle('AI-News').items.add({ Title: '...', Link: { Url: '...', Description: '...' }, ... })
   */
  console.log(`[STUB] Create news: ${newsData.title}`);
}

async function spDeleteNews(itemId) {
  /*
   * TODO: Delete item from AI-News list
   * POST /_api/web/lists/getbytitle('AI-News')/items({id})/recycle
   * Alternative: pnp.sp.web.lists.getByTitle('AI-News').items.getById(itemId).recycle()
   */
  console.log(`[STUB] Delete news: ${itemId}`);
}

async function spLoadNews() {
  /*
   * TODO: Load all news items from AI-News list
   * GET /_api/web/lists/getbytitle('AI-News')/items?$orderby=Date desc&$select=Id,Title,Link,Note,Date
   * Alternative: pnp.sp.web.lists.getByTitle('AI-News').items.orderBy('Date', false).get()
   */
  console.log(`[STUB] Load news from SharePoint`);
  return [];
}

// --- USER CONTEXT ---
async function spGetCurrentUser() {
  /*
   * TODO: Get current user from SharePoint context
   * GET /_api/web/currentuser
   * Alternative: pnp.sp.web.currentUser.get()
   */
  console.log(`[STUB] Get current user`);
  return { email: "test@example.com", displayName: "Test User" };
}
```

#### Integration Points:
- **UI must call stub functions** for all CRUD operations
- Stub functions log to console for debugging
- Later: Replace stub implementation with actual REST calls
- All stubs should be in a separate module/file (e.g., `sharepoint.js`)

### Deliverable:
✅ SharePoint constants defined with TODO placeholders
✅ All stub functions created with detailed TODO comments
✅ UI calls stubs for all operations
✅ Console logs show when stubs are called
✅ Comments include both REST API and PnP JS alternatives

---

## 9. UX Polish

Apply final user experience enhancements:

### Requirements:

#### Date Formatting:
- All dates must display in **UK format: DD MMM YYYY**
- Examples: "02 Nov 2025", "15 Jan 2024"
- Implementation:
  ```javascript
  function formatDateUK(date) {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Intl.DateTimeFormat('en-GB', options).format(date);
  }
  ```
- Apply to:
  - File upload dates
  - Prompt last reviewed dates
  - AI News dates

#### List Scrolling:
- **File list**: max-height 300px, overflow-y: auto
- **Prompt list**: max-height 360px, overflow-y: auto
- **News list**: max-height (optional, if needed)
- Prevents cards from growing infinitely

#### Feedback Messages:
- Use **inline alerts/toasts** inside cards (not browser `alert()`)
- Success messages (green):
  - "Category created successfully"
  - "File uploaded successfully"
  - "Prompt added successfully"
  - "News added successfully"
- Error messages (red):
  - "Upload failed: [error message]"
  - "You don't have permission to delete."
  - "An error occurred. Please try again."
- Display for 3-5 seconds, then auto-dismiss

#### Mobile Responsiveness (<768px):
- **Cards**: Stack vertically (Prompt Space first, AI News second)
- **Prompt Space panels**: Stack Upload panel above Text Prompts panel
  - Optional: Implement accordion (see DESIGN.md Section 10.2.7)
- **Category chips**: Horizontal scroll (scrollbar visible on mobile)
- **Hero**: Stack left/right sides, reduce title font size to 40px

#### Animations:
- Smooth transitions (0.2s ease) for:
  - Button hovers
  - Chip hovers
  - Modal open/close (fade in + slide up)
- Spinner animation for loading states

### Deliverable:
✅ All dates formatted as DD MMM YYYY
✅ Lists have max-height with scroll
✅ Inline success/error messages implemented
✅ Mobile responsive layout tested
✅ Smooth animations applied

---

## 10. Testing Notes

Add these testing scenarios as **code comments** and test manually:

### Test Cases:

```javascript
/*
 * TESTING CHECKLIST:
 *
 * 1. No categories except Sales:
 *    - Should show only "Sales Enablement" chip
 *    - Delete button should NOT appear (protected)
 *    - File/prompt lists should work normally
 *
 * 2. Many categories (10+):
 *    - Category chips should scroll horizontally
 *    - No layout breaking or overflow issues
 *    - Active chip highlights correctly
 *
 * 3. No files in category:
 *    - Should display empty state message
 *    - Message: "No files in this category yet. Upload a document to store the approved version."
 *    - Drop zone still functional
 *
 * 4. No prompts in category:
 *    - Should display empty state message
 *    - Message: "No text prompts yet. Add one or upload a doc."
 *    - Add prompt button still functional
 *
 * 5. No news items:
 *    - Should display empty state message
 *    - Message: "No AI news yet. Add the latest OpenAI/Microsoft/Qlik items."
 *    - Add link button still functional
 *
 * 6. Current user not in HUB_OWNERS:
 *    - Delete buttons for categories should be hidden (except Sales Enablement, which is always hidden)
 *    - Delete buttons for files/prompts/news should be hidden
 *    - View buttons still visible
 *
 * 7. Current user in HUB_OWNERS:
 *    - All delete buttons visible (except for protected category)
 *    - Confirmation dialogs appear before delete
 *
 * 8. Simulate 403 error:
 *    - Modify stub to throw { status: 403 }
 *    - Should display inline error: "You don't have permission to perform this action."
 *    - Page should not crash
 *
 * 9. Simulate 401 error:
 *    - Modify stub to throw { status: 401 }
 *    - Should display inline error: "Your session has expired. Please refresh the page."
 *
 * 10. Mobile view (<768px):
 *     - Cards stack vertically
 *     - Panels stack within Prompt Space card
 *     - Chips scroll horizontally with visible scrollbar
 *     - All buttons remain clickable
 *
 * 11. Long file names / prompt titles:
 *     - Should truncate with ellipsis (...)
 *     - No layout breaking
 *
 * 12. Copy to clipboard:
 *     - View prompt modal > Copy prompt button
 *     - Should copy full prompt text to clipboard
 *     - Show brief confirmation (e.g., "Copied!")
 */
```

### Manual Testing Steps:
1. Open in browser without SharePoint connection
2. Test all CRUD operations (add/delete categories, files, prompts, news)
3. Test with different user permissions (owner vs. non-owner)
4. Test responsive layout (resize browser window)
5. Test empty states (clear all data in state)
6. Test error scenarios (modify stubs to throw errors)
7. Check console for stub function calls
8. Verify all UI elements match DESIGN.md specifications

### Deliverable:
✅ Testing checklist added as code comments
✅ All test cases pass successfully
✅ No console errors or warnings
✅ UI matches design specifications

---

## Implementation Order Summary

Complete tasks in this order for smoothest development:

1. **Page Shell** → Basic layout structure
2. **In-Memory State** → Data foundation
3. **Categories** → First interactive feature
4. **File Upload** → Half of Prompt Space card
5. **Text Prompts** → Other half of Prompt Space card
6. **AI News** → Second main card
7. **Permissions** → Access control layer
8. **SharePoint Stubs** → Integration preparation
9. **UX Polish** → Final touches
10. **Testing** → Quality assurance

---

## Additional Notes

### Development Tips:
- **Start simple**: Get in-memory version working first
- **Test frequently**: Check after each task completion
- **Follow design**: Refer to DESIGN.md for all styling details
- **Comment generously**: Add TODO comments for SharePoint integration
- **Think modular**: Structure code for easy SharePoint REST replacement

### When Ready for SharePoint:
1. Replace `SP_BASE` constant with actual SharePoint URL
2. Implement stub functions one at a time
3. Test each function with actual SharePoint lists/libraries
4. Handle SharePoint-specific error responses (403, 401, 500)
5. Replace `currentUser` with actual SharePoint context user
6. Replace `HUB_OWNERS` array with SharePoint group membership check

### File Structure Suggestion:
```
/ai-enablement-hub
├── index.html           # Main HTML structure
├── styles/
│   ├── variables.css    # CSS custom properties
│   ├── layout.css       # Hero, cards, responsive
│   ├── components.css   # Buttons, chips, modals
│   └── main.css         # Import all styles
├── scripts/
│   ├── state.js         # State management
│   ├── ui.js            # UI rendering functions
│   ├── events.js        # Event handlers
│   ├── sharepoint.js    # SharePoint API stubs
│   └── main.js          # Entry point
└── docs/
    ├── REQUIREMENTS.md  # Functional requirements
    ├── DESIGN.md        # Design specifications
    └── TASKS.md         # This file
```

---

**Document Version**: 1.0
**Last Updated**: 2025-11-02
**Author**: AI Enablement Development Team
**Status**: Ready for Implementation
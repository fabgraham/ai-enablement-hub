# AI Enablement Hub - Functional Requirements Document

## 1. Project Overview

### 1.1 Title
**AI Enablement Hub**

### 1.2 Context
- **Environment**: Internal-only application running inside Microsoft 365/SharePoint
- **Target Users**: Enablement team members with access to the SharePoint site
- **Purpose**: Centralized repository for storing and managing approved AI materials, prompts, and news

### 1.3 Business Value
Provides a single source of truth for AI-related enablement materials, ensuring consistency and easy access to approved prompts, documents, and news for the enablement team.

---

## 2. Goals & Objectives

Build a front-end page that enables users to:

1. **Manage categories** for organizing prompts and materials
2. **Upload and store documents** (doc/docx/pdf) within specific categories
3. **Store text-only prompts** without requiring file uploads
4. **Manage AI News links** for sharing relevant industry updates

---

## 3. Scope (MVP)

### 3.1 Page Structure
- **Single page application** with two distinct spaces:
  - **Prompt Space**: For managing categories, files, and prompts
  - **AI News**: For managing news links and updates

### 3.2 Default Configuration
- **Default Category**: "Sales Enablement" (cannot be deleted)

### 3.3 Core Features (MVP)
Users can perform the following actions:

#### Prompt Space
- Add new category
- Delete category (except default "Sales Enablement")
- Upload file into a category
- Delete file from a category
- Add text-only prompt into a category
- Delete prompt from a category

#### AI News Space
- Add AI News link
- Delete AI News link

---

## 4. Permissions & Roles

### 4.1 View Permissions
- **Internal-only** (Microsoft 365)
- Everyone with access to the SharePoint site can **view**:
  - Categories
  - Files
  - Prompts
  - AI News items

### 4.2 Destructive Actions (Restricted)

| Action | Required Role |
|--------|---------------|
| Delete category | Owners only |
| Delete file | Owners and Editors |
| Delete prompt | Owners and Editors |
| Delete AI News item | Owners and Editors |

### 4.3 Implementation Approach

#### Phase 1 (MVP): Hardcoded Owners
- Start with a hardcoded array in the front-end:
  ```javascript
  const HUB_OWNERS = ['fabricio@company.com'];
  ```
- The UI uses this array to determine whether to show delete buttons

#### Phase 2 (Future): SharePoint Group Integration
- Replace hardcoded array with SharePoint group membership check
- Group name: `AI-Hub-Owners`
- Check membership from current user context

### 4.4 Error Handling
- **UI must hide** restricted buttons for non-owners/non-editors
- **Code must still handle** SharePoint 403/401 responses if unauthorized users attempt restricted actions
- Display appropriate error messages when permission is denied

---

## 5. SharePoint Data Model

### 5.1 Document Library: AI-Prompt-Files

**Purpose**: Store uploaded documents

**Structure**:
```
/AI-Prompt-Files/
├── Sales Enablement/
│   ├── document1.pdf
│   └── document2.docx
├── Partner/
│   └── guide.pdf
└── MindTickle/
    └── training.doc
```

**Folder Naming**: Matches category names exactly

**Storage Rules**:
- Each category has a corresponding folder
- When a new category is created, a folder is automatically created in this library
- When a category is deleted, its folder and contents should be removed (future enhancement)

---

### 5.2 SharePoint List: AI-Prompts

**Purpose**: Store prompt metadata and text content

**Columns**:

| Column Name | Data Type | Required | Description |
|-------------|-----------|----------|-------------|
| Title | Single line of text | Yes | Prompt title/name |
| Category | Choice/Text | Yes | Category assignment (e.g., "Sales Enablement") |
| PromptText | Multiple lines of text | No | Actual prompt content (for text-only prompts) |
| Status | Choice | Yes | Options: `approved`, `draft`, `archived` |
| FileUrl | Hyperlink | No | Link to uploaded file (if applicable) |
| Owner | Person/Text | No | Person who created/owns the prompt |
| LastReviewed | Date | No | Date of last review |

**Item Types**:
1. **File-based prompt**: Has `FileUrl` populated, `PromptText` may be empty
2. **Text-only prompt**: Has `PromptText` populated, `FileUrl` is empty

---

### 5.3 SharePoint List: AI-News

**Purpose**: Store AI news links and updates

**Columns**:

| Column Name | Data Type | Required | Default | Description |
|-------------|-----------|----------|---------|-------------|
| Title | Single line of text | Yes | - | News item title |
| Link | Hyperlink | Yes | - | URL to the news article |
| Note | Multiple lines of text | No | - | Additional notes or summary |
| Date | Date | Yes | Today | Publication or entry date |

---

## 6. Business Rules

### 6.1 Category Management
1. **Protected Category**:
   - "Sales Enablement" is the default category and **cannot be deleted**
   - UI must disable/hide delete option for this category

2. **Category Creation**:
   - When creating a new category, automatically create a corresponding folder in the `AI-Prompt-Files` document library

3. **Category Deletion** (Future):
   - When deleting a category, remove all associated files and prompts
   - Delete the corresponding folder in the document library
   - MVP: Show warning that files will remain until manual cleanup

### 6.2 Prompt Management
1. **File Upload Behavior**:
   - When user uploads a file, create a list item in `AI-Prompts` with `FileUrl` filled
   - Store the physical file in the appropriate category folder in `AI-Prompt-Files`

2. **Text-only Prompt Behavior**:
   - When user adds a text prompt, create a list item in `AI-Prompts` with `PromptText` filled
   - No file storage required

3. **Status Management** (MVP):
   - All prompts added through the Prompt Space are automatically set to `Status = "approved"`
   - Future enhancement: Add workflow for draft/approval process

### 6.3 Display Rules
1. **Prompt Space**:
   - Only show items where `Status = "approved"` in the main view
   - Hide draft and archived items (unless user specifically requests to see them)

2. **AI News**:
   - Display all items by default
   - Sort by `Date` (most recent first)

### 6.4 File Upload Specifications
- **No file type restrictions**: Any file type is acceptable (not limited to doc/docx/pdf)
- **No file size limits** enforced by application (SharePoint limits still apply)
- **No naming conventions** required

---

## 7. Technical Architecture

- Build a single-page front-end using plain HTML, CSS, and ES6 JavaScript (no Vue, no Angular, no Tailwind).
- Structure the code in small modules so it can later be dropped into a SharePoint Framework (SPFx) web part if needed.
- All data access must use SharePoint REST (/_api/web/...) with fetch.
- Add comments where PnP JS could be used as an alternative, but do not require it.
- The page must still run in “in-memory” mode when SharePoint is not present (for local dev in the IDE).

### 7.1 Front-End Technology Stack

**Primary Stack**:
- **HTML** for structure
- **CSS** for styling
- **ES6 modules** for JavaScript functionality
- **No framework required** for MVP

**Rationale**:
- Easy to upload to a SharePoint document library
- Simple to embed in SharePoint pages
- No build process or dependencies required

**Optional Enhancement**:
- **React single-file component** if later wrapping in SharePoint Framework (SPFx)

### 7.2 SharePoint Integration

**Primary Approach**: SharePoint REST API
- Use `/_api/web/...` endpoints
- Use native `fetch` API for HTTP requests

**Code Comments**:
- Include comments in code indicating where PnP JS could replace REST API calls
- Example: `// Alternative: pnp.sp.web.lists.getByTitle("AI-Prompts").items.add(...)`

**Rationale**:
- REST API is always available in SharePoint environments
- PnP JS may not always be available or allowed
- Easier to debug and understand for developers unfamiliar with PnP

### 7.3 REST API Operations Required

#### Categories
- **Read**: Retrieve distinct category values from `AI-Prompts` list
- **Create**: Add folder to `AI-Prompt-Files` library
- **Delete**: Remove folder from `AI-Prompt-Files` library

#### Prompts (AI-Prompts List)
- **Read**: `GET /_api/web/lists/getbytitle('AI-Prompts')/items?$filter=Status eq 'approved'`
- **Create**: `POST /_api/web/lists/getbytitle('AI-Prompts')/items`
- **Delete**: `POST /_api/web/lists/getbytitle('AI-Prompts')/items({id})/recycle`

#### Files (AI-Prompt-Files Library)
- **Upload**: `POST /_api/web/GetFolderByServerRelativeUrl('...')/Files/add(...)`
- **Delete**: `POST /_api/web/GetFileByServerRelativeUrl('...')/recycle`

#### AI News (AI-News List)
- **Read**: `GET /_api/web/lists/getbytitle('AI-News')/items?$orderby=Date desc`
- **Create**: `POST /_api/web/lists/getbytitle('AI-News')/items`
- **Delete**: `POST /_api/web/lists/getbytitle('AI-News')/items({id})/recycle`

---

## 8. User Interface Requirements

### 8.1 Layout
- **Single page** divided into two main sections:
  1. Prompt Space (top or left)
  2. AI News (bottom or right)

### 8.2 Prompt Space Components
- Category selector/filter
- "Add Category" button (visible to all)
- "Delete Category" button (visible to owners only, disabled for "Sales Enablement")
- File upload area per category
- Text prompt input area
- List of prompts/files within selected category
- Delete icons/buttons for files and prompts (visible to owners and editors)

### 8.3 AI News Components
- "Add News" button (visible to all)
- List of news items with:
  - Title
  - Link (clickable)
  - Note/description
  - Date
- Delete button per item (visible to owners and editors)

### 8.4 User Feedback
- Success messages for: category created, file uploaded, prompt added, news added
- Confirmation dialogs for: category deletion, file deletion, prompt deletion, news deletion
- Error messages for:
  - Permission denied (403/401)
  - File upload failures
  - Network errors
  - Invalid input

---

## 9. User Stories & Acceptance Criteria

### 9.1 Category Management

**User Story 1**: As an enablement team member, I want to create a new category so I can organize prompts by topic.

**Acceptance Criteria**:
- [ ] User can click "Add Category" button
- [ ] User enters category name in a form/modal
- [ ] System creates folder in `AI-Prompt-Files` library
- [ ] New category appears in category selector
- [ ] Success message displayed

**User Story 2**: As an owner, I want to delete a category so I can remove obsolete topics.

**Acceptance Criteria**:
- [ ] Delete button only visible to owners
- [ ] "Sales Enablement" category cannot be deleted (button disabled/hidden)
- [ ] Confirmation dialog appears before deletion
- [ ] System removes folder from document library (future)
- [ ] Category removed from selector
- [ ] Success message displayed

---

### 9.2 File Upload & Management

**User Story 3**: As an enablement team member, I want to upload a document to a category so I can share approved materials.

**Acceptance Criteria**:
- [ ] User selects category
- [ ] User clicks "Upload File" or drag-and-drops file
- [ ] File uploads to correct folder in `AI-Prompt-Files`
- [ ] List item created in `AI-Prompts` with `FileUrl` populated
- [ ] `Status` set to "approved"
- [ ] File appears in category view
- [ ] Success message displayed

**User Story 4**: As an owner/editor, I want to delete an uploaded file so I can remove outdated materials.

**Acceptance Criteria**:
- [ ] Delete button only visible to owners and editors
- [ ] Confirmation dialog appears before deletion
- [ ] File removed from document library
- [ ] List item removed from `AI-Prompts`
- [ ] File disappears from category view
- [ ] Success message displayed

---

### 9.3 Text-Only Prompt Management

**User Story 5**: As an enablement team member, I want to add a text-only prompt so I can share quick AI prompts without creating a document.

**Acceptance Criteria**:
- [ ] User selects category
- [ ] User clicks "Add Prompt" button
- [ ] User enters title and prompt text in form
- [ ] List item created in `AI-Prompts` with `PromptText` populated
- [ ] `Status` set to "approved"
- [ ] Prompt appears in category view
- [ ] Success message displayed

**User Story 6**: As an owner/editor, I want to delete a text prompt so I can remove incorrect or outdated prompts.

**Acceptance Criteria**:
- [ ] Delete button only visible to owners and editors
- [ ] Confirmation dialog appears before deletion
- [ ] List item removed from `AI-Prompts`
- [ ] Prompt disappears from category view
- [ ] Success message displayed

---

### 9.4 AI News Management

**User Story 7**: As an enablement team member, I want to add AI news so I can share relevant industry updates with the team.

**Acceptance Criteria**:
- [ ] User clicks "Add News" button
- [ ] User enters title, link, and optional note in form
- [ ] Date auto-populated with current date
- [ ] List item created in `AI-News`
- [ ] News item appears in AI News section
- [ ] Success message displayed

**User Story 8**: As an owner/editor, I want to delete AI news so I can remove outdated or irrelevant items.

**Acceptance Criteria**:
- [ ] Delete button only visible to owners and editors
- [ ] Confirmation dialog appears before deletion
- [ ] List item removed from `AI-News`
- [ ] News item disappears from AI News section
- [ ] Success message displayed

---

### 9.5 Permission Handling

**User Story 9**: As a non-owner/non-editor, I should not see delete buttons so I know what actions are available to me.

**Acceptance Criteria**:
- [ ] Delete buttons hidden for users not in HUB_OWNERS or HUB_EDITORS
- [ ] Add/create actions remain visible to all users
- [ ] UI clearly indicates read-only vs. edit permissions

**User Story 10**: As a developer, I want the system to handle unauthorized actions gracefully so users see helpful error messages.

**Acceptance Criteria**:
- [ ] If unauthorized user attempts delete (via API manipulation), catch 403/401
- [ ] Display user-friendly error: "You do not have permission to perform this action"
- [ ] Log error details for debugging
- [ ] Application remains stable (no crashes)

---

## 10. Future Enhancements (Out of Scope for MVP)

### 10.1 Workflow & Approval Process
- Add draft/approval workflow for prompts
- Email notifications for approval requests
- History tracking for status changes

### 10.2 Enhanced Category Management
- Cascade delete: remove all files and prompts when deleting category
- Category renaming capability
- Category descriptions/metadata

### 10.3 Advanced Search & Filtering
- Full-text search across prompts
- Filter by owner, date range, category
- Tag-based organization

### 10.4 Enhanced Permissions
- Replace hardcoded `HUB_OWNERS` array with SharePoint group membership check
- Role-based access control (RBAC) for more granular permissions
- Audit log for all destructive actions

### 10.5 User Experience
- Drag-and-drop file upload
- Bulk upload capability
- Preview for documents
- Copy-to-clipboard for text prompts
- Export functionality (CSV, JSON)

### 10.6 AI News Enhancements
- Auto-fetch article preview/thumbnail
- Categorization for news items
- Upvote/rating system
- Comments on news items

---

## 11. Non-Functional Requirements

### 11.1 Performance
- Page load time: < 3 seconds on standard corporate network
- File upload: Support files up to SharePoint's maximum (typically 250MB)
- Responsive UI: Actions should provide immediate feedback (loading indicators)

### 11.2 Compatibility
- **Browsers**: Modern browsers (Edge, Chrome, Firefox, Safari - last 2 versions)
- **SharePoint**: SharePoint Online (Microsoft 365)
- **Devices**: Desktop and tablet (mobile optional for MVP)

### 11.3 Accessibility
- Follow WCAG 2.1 Level AA guidelines where possible
- Keyboard navigation support
- Screen reader friendly
- Sufficient color contrast

### 11.4 Security
- Use SharePoint's built-in authentication (no custom auth)
- Validate all user inputs on client and server side
- Use SharePoint's permission model for authorization
- No sensitive data stored in client-side code (except hardcoded owner emails for MVP)

### 11.5 Maintainability
- Code comments explaining SharePoint REST API calls
- Clear variable and function naming
- Modular code structure (separate concerns)
- Documentation for future developers

---

## 12. Assumptions & Dependencies

### 12.1 Assumptions
1. SharePoint site and lists/libraries are pre-created or will be created by SharePoint admin
2. Users have appropriate SharePoint licenses
3. Users access the application through a modern web browser
4. Network connectivity to SharePoint Online is available
5. JavaScript is enabled in user browsers

### 12.2 Dependencies
1. **SharePoint Lists**:
   - `AI-Prompts` list must exist with correct columns
   - `AI-News` list must exist with correct columns

2. **SharePoint Document Library**:
   - `AI-Prompt-Files` library must exist
   - Default folder "Sales Enablement" should be pre-created

3. **User Permissions**:
   - Users must have at least "Read" access to the SharePoint site
   - Owners/Editors must have "Edit" or "Full Control" permissions

4. **Browser APIs**:
   - Fetch API support
   - ES6 module support
   - Local Storage (optional, for caching)

---

## 13. Success Metrics

### 13.1 Adoption Metrics
- Number of active users per week/month
- Number of prompts uploaded
- Number of files uploaded
- Number of AI News items added

### 13.2 Quality Metrics
- Error rate (< 1% of actions result in errors)
- User feedback/satisfaction score
- Time to complete common tasks (upload file, add prompt)

### 13.3 Technical Metrics
- Page load time
- API response time
- Failed API calls percentage

---

## 14. Glossary

| Term | Definition |
|------|------------|
| Category | A logical grouping for organizing prompts and files (e.g., "Sales Enablement", "Partner") |
| Prompt Space | The section of the application dedicated to managing prompts and files |
| AI News | Industry updates, articles, and news related to AI |
| Prompt | A text instruction or template used with AI tools (can be text-only or file-based) |
| HUB_OWNERS | Hardcoded array of email addresses with full delete permissions |
| HUB_EDITORS | Users with permission to delete files, prompts, and news (but not categories) |
| MVP | Minimum Viable Product - the initial release with core features only |
| SharePoint REST API | HTTP-based API for interacting with SharePoint lists, libraries, and data |
| PnP JS | SharePoint Patterns and Practices JavaScript library (alternative to REST API) |

---

## 15. Appendix

### 15.1 Example SharePoint List Setup

#### AI-Prompts List Configuration
```
List Name: AI-Prompts
List Type: Custom List

Columns:
- Title (Single line of text) - Default column
- Category (Choice)
  - Choices: Sales Enablement, Partner, MindTickle (add more as needed)
  - Default: Sales Enablement
- PromptText (Multiple lines of text)
  - Plain text or Rich text
  - Enhanced Rich Text: No
- Status (Choice)
  - Choices: approved, draft, archived
  - Default: approved
- FileUrl (Hyperlink)
  - Format: Hyperlink
- Owner (Person or Group)
  - Allow multiple selections: No
- LastReviewed (Date and Time)
  - Format: Date only
```

#### AI-News List Configuration
```
List Name: AI-News
List Type: Custom List

Columns:
- Title (Single line of text) - Default column
- Link (Hyperlink)
  - Format: Hyperlink
- Note (Multiple lines of text)
  - Plain text or Rich text
  - Enhanced Rich Text: No
- Date (Date and Time)
  - Format: Date only
  - Default: [Today]
```

#### AI-Prompt-Files Library Configuration
```
Library Name: AI-Prompt-Files
Library Type: Document Library

Folders:
- Sales Enablement (default, required)
- (Additional folders created dynamically by application)

Settings:
- Versioning: Optional (Major versions)
- Content Approval: No (for MVP)
- Checkout Requirement: No
```

---

### 15.2 Example REST API Calls

#### Get All Approved Prompts
```javascript
// GET request
fetch("/_api/web/lists/getbytitle('AI-Prompts')/items?$filter=Status eq 'approved'&$select=Id,Title,Category,PromptText,FileUrl,Owner,LastReviewed", {
  method: 'GET',
  headers: {
    'Accept': 'application/json;odata=verbose'
  }
})
```

#### Create New Prompt (Text-only)
```javascript
// POST request
fetch("/_api/web/lists/getbytitle('AI-Prompts')/items", {
  method: 'POST',
  headers: {
    'Accept': 'application/json;odata=verbose',
    'Content-Type': 'application/json;odata=verbose',
    'X-RequestDigest': document.getElementById('__REQUESTDIGEST').value
  },
  body: JSON.stringify({
    __metadata: { type: 'SP.Data.AI-PromptsListItem' },
    Title: 'Example Prompt',
    Category: 'Sales Enablement',
    PromptText: 'This is the prompt text...',
    Status: 'approved'
  })
})
```

#### Upload File
```javascript
// Upload file to folder
fetch("/_api/web/GetFolderByServerRelativeUrl('/sites/yoursite/AI-Prompt-Files/Sales Enablement')/Files/add(url='filename.pdf',overwrite=true)", {
  method: 'POST',
  headers: {
    'Accept': 'application/json;odata=verbose',
    'X-RequestDigest': document.getElementById('__REQUESTDIGEST').value
  },
  body: fileArrayBuffer
})
```

---

**Document Version**: 1.0
**Last Updated**: 2025-11-02
**Author**: AI Enablement Team
**Status**: Draft - Pending Review
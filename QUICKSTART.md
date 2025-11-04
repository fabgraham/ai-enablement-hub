# Quick Start Guide - AI Enablement Hub

## Opening the Application

Simply open `index.html` in any modern web browser. The application works immediately without any setup.

## What You Can Do

### 1. Manage Categories

**Add a Category:**
1. Click the "+ New category" button in the Prompt Space card
2. Enter a category name (e.g., "Partner", "MindTickle")
3. Click "Create Category"

**Switch Categories:**
- Click on any category chip to view its contents
- The active category is highlighted in blue

**Delete a Category:**
- Only available if you're an owner (configured in code)
- Click the "×" icon on a category chip
- Confirm deletion

### 2. Upload Files

**Upload a Document:**
1. Select a category
2. Drag and drop a file onto the drop zone, or click to browse
3. Only .doc, .docx, and .pdf files up to 10MB are accepted
4. File appears in the list below

**Delete a File:**
- Click the trash icon next to a file
- Confirm deletion

### 3. Manage Text Prompts

**Add a Prompt:**
1. Select a category
2. Click "Add prompt" button
3. Enter a title and prompt text
4. Click "Add Prompt"

**View a Prompt:**
- Click the eye icon next to any prompt
- Use "Copy prompt" button to copy to clipboard

**Delete a Prompt:**
- Click the trash icon next to a prompt
- Confirm deletion

### 4. Add AI News

**Add a News Item:**
1. Click "+ Add link" in the AI News card
2. Enter title, URL, and optional notes
3. Click "Add News"

**View a News Article:**
- Click on the news title to open in a new tab

**Delete a News Item:**
- Click the trash icon next to a news item
- Confirm deletion

## Tips

- **Dates**: All dates display in UK format (DD MMM YYYY)
- **Empty States**: Helpful messages appear when lists are empty
- **Keyboard**: Press ESC to close any modal dialog
- **Responsive**: Resize your browser to see mobile layout
- **Permissions**: To test owner permissions, edit `HUB_OWNERS` in `scripts/permissions.js`

## Testing Different User Roles

1. Open `scripts/permissions.js`
2. Modify the `HUB_OWNERS` array:
   ```javascript
   // Add your test email to see owner features
   const HUB_OWNERS = ["fabricio@company.com", "your-email@company.com"];

   // Or clear it to test non-owner view
   const HUB_OWNERS = [];
   ```
3. Reload the page

## Browser Console

Open the browser developer console (F12) to see:
- SharePoint stub function calls
- State changes
- Any errors or warnings

## Limitations (In-Memory Mode)

- All data resets when you reload the page
- No actual file uploads (simulated only)
- No SharePoint integration (stubs only)

This is perfect for testing and development!

## Next: Deploy to SharePoint

When ready for production:
1. Create SharePoint lists and libraries (see REQUIREMENTS.md)
2. Update SharePoint configuration in `scripts/sharepoint.js`
3. Implement REST API calls (replace stubs)
4. Upload files to SharePoint or wrap in SPFx web part

## Need Help?

- **Design Details**: See `DESIGN.md`
- **Requirements**: See `REQUIREMENTS.md`
- **Implementation Tasks**: See `TASKS.md`
- **Full Documentation**: See `README.md`

---

Enjoy using the AI Enablement Hub!

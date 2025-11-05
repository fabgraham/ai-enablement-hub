# AI Enablement Hub - Deployment Instructions

## Quick Start: Upload to OneDrive for Business

### Step 1: Locate Your OneDrive for Business

Choose one of these methods to access your OneDrive:

**Method A: Office 365 Portal**
1. Go to https://www.office.com
2. Sign in with your work credentials
3. Click the **OneDrive** icon (blue cloud)

**Method B: Direct URL**
- Go to https://onedrive.com
- Sign in with your work account

**Method C: Desktop App**
- Look for the blue OneDrive cloud icon in your system tray (Windows) or menu bar (Mac)
- Right-click → "Open OneDrive folder"

---

### Step 2: Upload the File

1. Navigate to a folder in your OneDrive (create a new one if needed, e.g., "AI-Hub")
2. Click **"Upload"** → **"Files"**
3. Select `ai-hub-standalone.html` from your local project folder
4. Wait for upload to complete

---

### Step 3: Share the File

1. **Find the file** in OneDrive
2. **Right-click** on `ai-hub-standalone.html`
3. Click **"Share"**
4. Choose sharing options:
   - **Option A: Anyone with the link** (easier for testing)
   - **Option B: Specific people** (more secure)
5. **Copy the link**
6. **Share the link** with your colleagues via email/Teams

---

### Step 4: What to Tell Your Colleagues

When sharing the link, let them know:

```
Hi team,

I've created a demo of our AI Enablement Hub. Please test it out:

[PASTE LINK HERE]

IMPORTANT:
- This is a DEMO version for UI/UX testing
- Each person has their OWN data (not shared between users)
- Data is stored in your browser (persists between sessions)
- We'll connect it to SharePoint later for real collaboration

Please test:
✓ Adding categories
✓ Adding text prompts
✓ Adding AI news links
✓ Search and sorting
✓ Overall usability

Let me know your feedback!
```

---

## What Works in This Version

### ✅ Fully Functional
- Complete UI with responsive design
- Category management (add/delete)
- Text prompts (add/view/copy/delete)
- AI News links (add/delete)
- File upload simulation
- Search and sorting
- Data persistence (localStorage)

### ⚠️ Limitations
- **No shared data** - each user has their own isolated data
- **No real file uploads** - files are simulated (names/dates shown only)
- **No SharePoint integration** - data stored in browser only
- **No permissions** - everyone can add/delete (for demo purposes)

---

## Updating the File

When you make changes:

1. **Edit your source files** in the project folder
2. **Regenerate** the bundled file (or have me create an updated one)
3. **Upload** the new version to OneDrive (replace existing file)
4. **Tell users to refresh** their browser (Ctrl+F5 or Cmd+Shift+R)
5. **Their data will remain intact** - updates don't affect stored data

---

## Testing Checklist

Ask your colleagues to test:

- [ ] Open the link - does it load correctly?
- [ ] Add a new category - does it appear?
- [ ] Add a text prompt - can you view and copy it?
- [ ] Add an AI news link - does it save?
- [ ] Use the search box - does filtering work?
- [ ] Try on mobile/tablet - is it responsive?
- [ ] Close browser and reopen - does data persist?
- [ ] Overall feedback - is the UI intuitive?

---

## Next Steps: SharePoint Integration

Once you've gathered feedback and are ready for production:

### Phase 1: Setup SharePoint Infrastructure
1. Create SharePoint lists:
   - `AI-Prompts` list (columns: Title, Category, PromptText, Status, Owner)
   - `AI-News` list (columns: Title, Link, Note, Date)
2. Create SharePoint document library:
   - `AI-Prompt-Files` library (for uploaded documents)

### Phase 2: Implement SharePoint Integration
1. Update the code to use SharePoint REST API
2. Replace localStorage calls with SharePoint data operations
3. Configure permissions (who can add/delete)

### Phase 3: Deploy to SharePoint
Choose one:
- **Option A**: Upload to SharePoint document library + embed via iframe
- **Option B**: Package as SPFx web part (more robust)

**I can help you with all of these steps when you're ready!**

---

## Troubleshooting

### File won't open
- Make sure the file extension is `.html`
- Try downloading the file and opening it locally first

### Changes don't appear
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5 or Cmd+Shift+R)

### Data disappeared
- Check if you're using the same browser
- Check if browser cleared localStorage/cookies
- Note: localStorage data is per-browser, not synced

### OneDrive link blocked
- Check with IT if OneDrive sharing is enabled
- Try using "Specific people" sharing instead of "Anyone with the link"

---

## Support

If you encounter issues:
1. Check the browser console for errors (F12 → Console tab)
2. Try in a different browser (Chrome, Edge, Firefox)
3. Verify the OneDrive link is accessible

---

## Version Information

- **Current Version**: Standalone Demo (localStorage)
- **Next Version**: SharePoint Integration
- **File**: `ai-hub-standalone.html`
- **Last Updated**: November 2025

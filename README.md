# AI Enablement Hub

A modern, SaaS-style web application for managing AI prompts, training materials, and industry news for enablement teams.

## Features

- **Prompt Management**: Organize prompts by category and upload training material files
- **Search Functionality**: Search and filter prompts and AI news in real-time
- **AI News**: Keep track of latest AI industry updates from OpenAI, Microsoft, Qlik, etc.
- **Category Organization**: Create custom categories to organize materials
- **Permission-Based Access**: Role-based access control for owners and editors
- **SharePoint Integration**: Ready for SharePoint Online deployment

## Getting Started

### Local Development

1. Open `index.html` in a modern web browser
2. The application runs in in-memory mode (no SharePoint required)
3. All changes are stored in browser memory and reset on page reload

### File Structure

```
ai-enablement-hub/
├── index.html              # Main HTML file
├── styles/
│   ├── main.css           # Main stylesheet (imports all others)
│   ├── variables.css      # CSS custom properties
│   ├── reset.css          # CSS reset
│   ├── typography.css     # Typography styles
│   ├── layout.css         # Page layout
│   ├── components.css     # Reusable components
│   ├── prompt-space.css   # Prompt Space card styles
│   └── ai-news.css        # AI News card styles
├── scripts/
│   ├── main.js            # Main application logic
│   ├── state.js           # State management
│   ├── sharepoint.js      # SharePoint API stubs
│   ├── permissions.js     # Permission checking
│   └── utils.js           # Utility functions
└── docs/
    ├── REQUIREMENTS.md    # Functional requirements
    ├── DESIGN.md          # Design specifications
    └── TASKS.md           # Implementation tasks
```

## Features Overview

### Prompt Space

- **Categories**: Organize prompts into categories (Sales Enablement is default and protected)
- **File Upload**: Drag-and-drop or click to upload Word/PDF files (max 10MB)
- **Search**: Real-time search to filter files by name
- **File Management**: View uploaded files with dates and delete capabilities

### AI News

- **Add Links**: Share AI news articles with title, URL, and optional notes
- **Search**: Real-time search to filter news by title and notes
- **Auto-Dating**: News items automatically dated in UK format (DD MMM YYYY)
- **External Links**: News titles link directly to articles (open in new tab)

### Permissions

- **Owners**: Can delete categories (except protected ones)
- **Editors**: Can delete files, prompts, and news items
- **All Users**: Can view and add content

Default owner: `fabricio@company.com` (configured in `scripts/permissions.js`)

## SharePoint Integration

The application is ready for SharePoint integration. All SharePoint operations are stubbed in `scripts/sharepoint.js` with detailed TODO comments.

### Required SharePoint Setup

1. **Document Library**: `AI-Prompt-Files`
   - Folder-based structure (one folder per category)

2. **Lists**:
   - `AI-Prompts`: Store prompt metadata and text
   - `AI-News`: Store news items

3. **Permissions**:
   - SharePoint group: `AI-Hub-Owners` (for category management)
   - Site permissions: Editors can manage content

### Implementing SharePoint Calls

Each stub function in `sharepoint.js` includes:
- SharePoint REST API implementation details
- PnP JS alternative syntax
- Error handling requirements

## Design Philosophy

This application uses a **clean SaaS-style design**:
- Modern, minimal aesthetic
- Generous white space
- Pill-shaped buttons
- Card-based layout
- No SharePoint/Office default styling

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Edge (last 2 versions)
- Safari (last 2 versions)

## Responsive Design

- **Desktop (>768px)**: Two-column layout with 50/50 split
- **Tablet (768px-1024px)**: Adjusted proportions
- **Mobile (<768px)**: Stacked single-column layout

## Testing

Open the browser console to see stub function calls. All CRUD operations are logged.

### Test Scenarios

1. Add/delete categories
2. Upload files (try valid and invalid file types)
3. Add/view/delete prompts
4. Add/delete news items
5. Test responsive layout (resize browser window)
6. Test with different user permissions (change `HUB_OWNERS` in `permissions.js`)

## Accessibility

- WCAG 2.1 Level AA compliant
- Keyboard navigation support
- Screen reader friendly
- Proper ARIA labels and semantic HTML

## Development Notes

- All dates are formatted in UK format: DD MMM YYYY
- State is in-memory only (resets on page reload)
- SharePoint calls are stubbed for local development
- File size limit: 10MB
- Allowed file types: .doc, .docx, .pdf

## Next Steps for Production

1. Replace SharePoint configuration in `sharepoint.js`:
   - Update `SP_BASE` with actual SharePoint URL
   - Implement stub functions with REST API calls

2. Configure permissions:
   - Update `HUB_OWNERS` array or integrate with SharePoint groups

3. Deploy to SharePoint:
   - Upload files to SharePoint document library
   - Embed in SharePoint page or convert to SPFx web part

## License

Internal use only - AI Enablement Team

---

**Last Updated**: November 2025
**Version**: 1.0.0

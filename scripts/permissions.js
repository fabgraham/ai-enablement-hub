/**
 * ============================================
 * AI Enablement Hub - Permissions
 * ============================================
 *
 * Permission checking for UI display and access control.
 */

// Permissions configuration
// TODO: Phase 2 - Replace with SharePoint group membership check
const HUB_OWNERS = ["fabricio@company.com"];
const HUB_EDITORS = [];

/**
 * Check if user is an owner
 * @param {string} userEmail - User email address
 * @returns {boolean}
 *
 * TODO: Phase 2 implementation:
 * - Check SharePoint group 'AI-Hub-Owners'
 * - Use: GET /_api/web/sitegroups/getbyname('AI-Hub-Owners')/users
 * - Alternative (PnP JS): pnp.sp.web.siteGroups.getByName('AI-Hub-Owners').users.get()
 */
export function isOwner(userEmail) {
  return HUB_OWNERS.includes(userEmail);
}

/**
 * Check if user is an editor
 * @param {string} userEmail - User email address
 * @returns {boolean}
 *
 * TODO: Phase 2 implementation:
 * - Check SharePoint group 'AI-Hub-Editors' or site Editors group
 * - Owners are automatically editors
 */
export function isEditor(userEmail) {
  return isOwner(userEmail) || HUB_EDITORS.includes(userEmail);
}

/**
 * Check if user can delete items
 * @param {string} userEmail - User email address
 * @returns {boolean}
 *
 * Permission rules:
 * - Category delete = owners only
 * - File delete = owners and editors
 * - Prompt delete = owners and editors
 * - News delete = owners and editors
 */
export function canDelete(userEmail) {
  return isEditor(userEmail);
}

/**
 * Check if user can delete categories
 * @param {string} userEmail - User email address
 * @returns {boolean}
 */
export function canDeleteCategory(userEmail) {
  return isOwner(userEmail);
}

/**
 * Handle permission errors from SharePoint API calls
 * @param {Error} error - Error object from failed API call
 * @returns {string} - User-friendly error message
 */
export function handlePermissionError(error) {
  if (error.status === 403) {
    return "You don't have permission to perform this action.";
  } else if (error.status === 401) {
    return "Your session has expired. Please refresh the page.";
  } else if (error.status === 500) {
    return "An error occurred on the server. Please try again later.";
  } else {
    return "An error occurred. Please try again.";
  }
}

# 🐞 Bug Report – Inventory Dashboard

This document contains all identified issues in the Inventory Dashboard application, including functional, UI/UX, and responsiveness-related bugs.

---

## BUG-001 – Sidebar toggle behaves inconsistently due to double click handlers

### **Module:** Sidebar / Navigation  
### **Severity:** Medium  
### **Priority:** Medium  
### **Environment:** Chrome (latest), Windows 10, Mobile & Desktop Views

### **Description:**  
Two separate `click` event listeners are attached to the same toggle button (`#toggleSidebar`).  
Both `manual-open` and `pinned` states toggle at the same time, causing unpredictable sidebar width and behavior.

### **Steps to Reproduce:**
1. Open the dashboard.  
2. Click the **menu button** repeatedly.  
3. Switch between desktop and mobile view.  
4. Observe sidebar width changes.

### **Expected Result:**  
- Sidebar should open/close predictably.  
- Only **one** toggle behavior should occur per click.  
- Desktop and mobile behaviors should not conflict.

### **Actual Result:**  
- Sidebar may expand unexpectedly or remain expanded.  
- Both "manual-open" and "pinned" states toggle simultaneously.  
- Behavior feels inconsistent and confusing.

---

## BUG-002 – Sidebar labels do not consistently appear in mobile view while manually opened

### **Module:** Sidebar / Responsive Layout  
### **Severity:** Low  
### **Priority:** Medium  
### **Environment:** Chrome (mobile simulation), Android Device

### **Description:**  
Sidebar labels (`Home`, `Inventory`, `Reports`, etc.) are hidden by default.  
On mobile, hovering is disabled (no pointer device), so labels should appear during **manual-open**.  
However, labels do not always appear reliably.

### **Steps to Reproduce:**
1. Shrink the browser width below 768px.  
2. Tap the **menu icon** to expand sidebar.  
3. Check if labels are visible.

### **Expected Result:**  
- Sidebar labels should be visible whenever sidebar is manually opened on mobile.

### **Actual Result:**  
- Labels sometimes remain hidden or flicker during transitions.

---

## BUG-003 – Empty Alerts state not handled (no message shown)

### **Module:** Alerts Section  
### **Severity:** Low  
### **Priority:** Low  
### **Environment:** Chrome, Windows 10

### **Description:**  
Alerts are generated only when `onhand < reorder`.  
If all items are above reorder point, alerts list is empty without any user-friendly indication.

### **Steps to Reproduce:**
1. Modify inventory data so that all items have `onhand >= reorder`.  
2. Reload the dashboard.  
3. Check the Alerts list.

### **Expected Result:**  
- Should display a message like:  
  _“No alerts. All items are sufficiently stocked.”_

### **Actual Result:**  
- Alerts section appears completely empty.

---

## BUG-004 – Theme toggle preference not saved after page refresh

### **Module:** Theme Toggle (Dark / Light Mode)  
### **Severity:** Low  
### **Priority:** Low  
### **Environment:** Chrome, Windows 10

### **Description:**  
Theme toggling works correctly (dark ↔ light), but preference does **not persist** after refresh.  
Every refresh loads default (dark mode), ignoring user selection.

### **Steps to Reproduce:**
1. Click **Theme Toggle**.  
2. Switch to Light Mode.  
3. Refresh the page (F5).

### **Expected Result:**  
- Selected theme should persist using `localStorage` or cookie.

### **Actual Result:**  
- Theme resets to dark mode after every page reload.

---

## BUG-005 – Search filter does not reset smoothly for empty input (UX issue)

### **Module:** Search Bar / Inventory Filtering  
### **Severity:** Low  
### **Priority:** Low  
### **Environment:** Chrome, Windows 10

### **Description:**  
Filtering works correctly, but when the user clears the search bar, the filter logic still executes unnecessarily and may cause slight UI delay on slower devices.

### **Steps to Reproduce:**
1. Type any search term.  
2. Clear the search box.  
3. Observe filtering behavior.

### **Expected Result:**  
- When input is empty, table should immediately reset to full inventory without filtering logic.

### **Actual Result:**  
- Code still performs `.filter()` even for empty string (harmless but unnecessary).

---

## BUG-006 – No animation/transition for sidebar expansion (optional UX issue)

### **Module:** Sidebar  
### **Severity:** Trivial  
### **Priority:** Very Low  
### **Description:**  
Sidebar snap-expand feels abrupt, especially on desktop.  
A smooth transition could improve usability.

---

# 🎯 Summary

| Bug ID | Severity | Priority | Status |
|--------|----------|----------|--------|
| BUG-001 | Medium | Medium | New |
| BUG-002 | Low | Medium | New |
| BUG-003 | Low | Low | New |
| BUG-004 | Low | Low | New |
| BUG-005 | Low | Low | New |
| BUG-006 | Trivial | Very Low | New |

---


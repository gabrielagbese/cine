# Clear Theatre.js Cache

Theatre.js stores state in browser's localStorage/IndexedDB. To ensure the FOV change takes effect:

## Quick Fix (Recommended)

1. Open your browser's Developer Console (F12 or Cmd+Option+I)
2. Go to the **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Find **Local Storage** → `http://localhost:5173` (or your dev server URL)
4. Look for keys starting with `theatreJS-` or `theatre-`
5. **Delete all Theatre.js related keys**
6. Refresh the page (Cmd+R or F5)

## Nuclear Option

Run this in your browser console:
```javascript
localStorage.clear();
sessionStorage.clear();
location.reload();
```

## Alternative: Force Fresh State

If clearing cache doesn't work, you can temporarily rename the project to force a fresh state:

In `App.tsx` line 27, change:
```typescript
export const theatreProject = getProject('Cinema Project', { 
  state: projectState
});
```

To:
```typescript
export const theatreProject = getProject('Cinema Project v2', { 
  state: projectState
});
```

Then change it back after confirming the responsive FOV works.

## Verify It's Working

After clearing cache:
1. Open Developer Tools → Console
2. Resize browser window (from wide to narrow)
3. You should see the 3D scene's field of view adjust dynamically
   - Mobile (< 768px): FOV = 110 (wider)
   - Tablet (768-1023px): FOV = 100
   - Desktop (≥ 1024px): FOV = 90

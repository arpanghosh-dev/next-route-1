# Advanced Routing Patterns in Next.js (App Router)

## Parallel Routes, Intercepting Routes & Unmatched Routes  
**Why · When · How · Real-World Use Cases**

---

## 1. Why These Routing Patterns Exist

Traditional routing is linear:

- One URL → One page  
- Navigating replaces the entire UI  

Modern applications need more:

- Modals that don’t destroy background state  
- Side panels, drawers, previews  
- Independent UI regions updating from the same URL  
- Deep linking without UI duplication  

Next.js solves this with three advanced routing concepts:

| Concept | Purpose |
|------|--------|
| Parallel Routes | Render multiple UI regions simultaneously |
| Intercepting Routes | Change navigation behavior without changing the URL |
| Unmatched Routes | Provide fallbacks when a parallel slot is inactive |

These are **UI composition tools**, not just routing tricks.

---

## 2. Parallel Routes

### What They Are

Parallel routes allow multiple routes to render at the same time, side by side, under a single layout.

They are declared using named slots:

- `@modal`
- `@sidebar`
- `@preview`

### Mental Model

Think of parallel routes as **named layout props**:

```ts
export default function Layout({
  children,
  modal,
  sidebar,
}: {
  children: ReactNode
  modal: ReactNode
  sidebar: ReactNode
}) {}
```

Each slot is independent and resolved separately.

### Why You Need Parallel Routes

Use them when:

- A part of the UI should not replace the whole page
- Multiple UI regions depend on the same URL
- You want background content to remain mounted

### Common Use Cases

| Scenario | Slot |
|------|------|
| Modal overlays | `@modal` |
| Slide-in panels | `@drawer` |
| Persistent sidebars | `@sidebar` |
| Preview panes | `@preview` |

### Mandatory Rule (Very Important)

Every parallel route slot **MUST have a default route**.

If you define:

```
@modal
```

You must add:

```
@modal/page.tsx
```

Even if it returns `null`.

```ts
export default function ModalDefault() {
  return null
}
```

❌ Missing this causes **“No route found”** errors.

---

## 3. Intercepting Routes

### What They Are

Intercepting routes allow you to intercept navigation to a route and render it somewhere else, **without changing the URL**.

They are defined using special folder syntax:

| Syntax | Meaning |
|------|--------|
| `(.)route` | Intercept sibling route |
| `(..)route` | Intercept parent |
| `(...)route` | Intercept root |

### Why Intercepting Routes Exist

Without interception:

- `/users/1` replaces `/users`
- Background state is lost

With interception:

- `/users/1` opens as a modal
- URL stays correct
- Refresh still works

### Core Use Case

**Modal routing with deep linking**

Behavior:

- Click user → modal opens
- Refresh → full page
- Direct URL → full page
- Same URL → different UI depending on navigation context

### Example Folder Structure

```
users
 ┣ (list)
 ┃ ┗ page.tsx            ← background
 ┣ @modal
 ┃ ┣ page.tsx            ← default (required)
 ┃ ┗ (.)[id]
 ┃   ┗ page.tsx          ← intercepted modal
 ┣ [id]
 ┃ ┗ page.tsx            ← full page
 ┗ layout.tsx
```

---

## 4. Route Groups (Critical Companion)

### Why Route Groups Are Required

If your list page and detail page share the same segment:

```
/users/page.tsx
/users/[id]/page.tsx
```

Then `/users/1` will replace the list.

### Solution

Isolate the background route using a route group:

```
(list)/page.tsx
```

### Route Groups

- Do **not** affect the URL
- Prevent route competition
- Preserve background UI

---

## 5. Unmatched Routes (Default Slots)

### What They Are

Unmatched routes are fallback UIs for parallel slots when nothing matches.

They are implemented using:

```
@slot/page.tsx
```

### Why They Matter

Without them:

- Routing fails
- Layout props are unresolved
- App crashes with “No route found”

With them:

- Slot renders nothing
- Layout remains stable

### Example

```ts
export default function ModalDefault() {
  return null
}
```

This tells Next.js:

> “When no modal is active, render nothing.”

---

## 6. Navigation Behavior (Critical Gotcha)

### Why “View Full Details” Didn’t Work

Once a route is intercepted:

```
/users/1 → intercepted
```

Navigating to the same URL again:

```tsx
<Link href="/users/1" />
```

➡️ will be intercepted again.

This is **expected behavior**.

### Correct Escape Pattern

To navigate to the full page:

```ts
router.back()     // remove interception
router.push(...)  // navigate normally
```

This is the **only supported way**.

---

## 7. When to Use These Patterns (Decision Table)

| Requirement | Use |
|-----------|----|
| Preserve background UI | Parallel + Intercept |
| Modal with deep linking | Parallel + Intercept |
| Independent UI regions | Parallel |
| Replace entire page | Normal routing |
| SEO-only detail pages | Normal routing |
| Drawer / preview | Parallel |
| Full page after refresh | Intercept |

---

## 8. When NOT to Use Them

Avoid these patterns if:

- UI is simple
- No modal or preview needed
- Navigation should always replace content
- SEO pages only

Overusing them adds unnecessary complexity.

---

## 9. Common Pitfalls

- ❌ Missing `@slot/page.tsx`
- ❌ Forgetting route groups
- ❌ Using `useParams()` incorrectly
- ❌ Expecting `<Link>` to escape interception
- ❌ Mixing App Router mental model with Pages Router logic

---

## 10. Mental Model Summary

- **Parallel Routes** = Layout Composition  
- **Intercepting Routes** = Navigation Control  
- **Unmatched Routes** = Stability Guarantees  

Together, they enable:

- Advanced UX
- Correct URLs
- Zero duplication
- Predictable state

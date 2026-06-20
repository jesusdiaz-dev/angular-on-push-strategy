# On Push Sandbox

## Project to learn how OnPush strategy really works

```
Review the summary of each Project exercise and it's solution in
./Summary.md

Review my own notes on
./SUMMARY.excalidraw
```

---

## Angular Change Detection Strategies

Angular has two change detection strategies:

### 1. `Default` (CheckAlways)

Angular checks **every component in the tree** on every event (user input, timers, HTTP responses, etc.).
It is simple but expensive for large apps — even components with no relevant data changes get checked.

### 2. `OnPush`

Angular **only checks a component** when one of these four triggers fires:

| Trigger                                               | What happens                                                    |
| ----------------------------------------------------- | --------------------------------------------------------------- |
| An `@Input()` reference changes                       | The component receives a new object/array reference             |
| An event originates inside the component              | A click, keyup, etc. fired from within the component's template |
| An `async` pipe resolves a new value                  | An Observable or Promise delivers a new emission                |
| `ChangeDetectorRef.markForCheck()` is called manually | You tell Angular "check me on the next cycle"                   |

---

## Why use OnPush?

- **Performance**: Angular skips the component entirely if none of the four triggers above fired. In large trees this can eliminate most redundant checks.
- **Predictability**: Forces a pure, immutable data-flow style — mutating objects silently breaks the UI, so bad patterns become obvious immediately.
- **Easier to reason about**: The component re-renders only in well-defined moments, which makes debugging easier.

---

## When to be careful (the tricky cases)

These are the exact scenarios where OnPush will **not** update the view and you need to understand why:

### Case 1 — Mutating an object/array instead of replacing it

```ts
// BAD: same reference → Angular sees no change → view is NOT updated
this.user.name = 'Alice';

// GOOD: new reference → triggers OnPush check
this.user = { ...this.user, name: 'Alice' };
```

### Case 2 — A service pushes data but the component has no `async` pipe

```ts
// If a service Subject emits, but you subscribed manually (subscribe())
// and just mutated a local property, OnPush won't re-render.
this.userService.user$.subscribe((u) => {
  this.user = u; // new ref, BUT no trigger fires → stale view
});

// Fix: call markForCheck() after assigning
this.userService.user$.subscribe((u) => {
  this.user = u;
  this.cdr.markForCheck();
});

// Or better: use async pipe in the template, which handles it automatically
```

### Case 3 — `setTimeout` / `setInterval` modifying a property

```ts
// Runs outside Angular zone OR just mutates — OnPush won't catch it
setTimeout(() => {
  this.count++; // view stays stale
}, 1000);

// Fix: markForCheck() or use an Observable + async pipe
setTimeout(() => {
  this.count++;
  this.cdr.markForCheck();
}, 1000);
```

### Case 4 — An event fires from a **parent** component, not from within

If a parent triggers something and passes new data through a shared service (not via `@Input`), the child with OnPush won't know. Only `@Input` reference changes, internal events, `async` pipe, or `markForCheck()` work.

### Case 5 — `detectChanges()` vs `markForCheck()`

- `markForCheck()` — marks the component and its ancestors for the **next** CD cycle (safe, lazy).
- `detectChanges()` — runs change detection **immediately** on this component and its children (synchronous, useful inside lifecycle hooks but can cause ExpressionChangedAfterItHasBeenChecked errors if misused).

---

## Exercises to observe these behaviors

1. **Mutation trap**: Create a component with OnPush, hold an object in a property, and mutate it on button click. See that the view does not update. Then fix it with spread/immutability.
2. **Service stream without async pipe**: Subscribe to a Subject manually, update a property, and notice the stale view. Fix with `markForCheck()`, then refactor to `async` pipe.
3. **setTimeout freeze**: Increment a counter inside `setTimeout`, notice the view is stuck, then add `markForCheck()` and see it update.
4. **Parent event, no @Input**: Have a parent call a service method that the child is also subscribed to. Observe the child does not re-render. Fix with `markForCheck()` inside the subscription.
5. **detectChanges inside ngAfterViewInit**: Call `detectChanges()` vs `markForCheck()` and observe timing and error differences.

---

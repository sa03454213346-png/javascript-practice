# Advanced JavaScript

Hands-on practice for the advanced JavaScript concepts — every example written from scratch to actually understand *how* things work, not just copy them.

Coming from a C++ and Python background, I focused on connecting each new idea to what I already knew.

## Files & Topics

| File | Concept |
| --- | --- |
| `async.js` | The event loop + closures — why single-threaded JS never freezes |
| `promise.js` | Promises: a single promise + promise **chaining** (`.then` → `.then`) |
| `asyncawait.js` | `async` / `await` with `try` / `catch` — the clean way to handle promises |
| `Asyncawait2.js` | `Promise.all` — running independent async tasks in parallel |
| `thisbind.js` | The `this` keyword and fixing lost context with `.bind()` |
| `prototypal.js` | Prototypal inheritance — adding methods via `prototype` |
| `es6module.js` | ES6 Modules — named exports + `export default` |
| `app.js` | Importing from an ES6 module (`import`) |
| `commonjs.js` | CommonJS — `module.exports` |
| `appC.js` | Importing from a CommonJS module (`require`) |
| `generators.js` | Generators & iterators — `function*`, `yield`, `.next()` |

## Key Takeaways

### The Event Loop
JavaScript itself is **synchronous and single-threaded** — one task at a time on the call stack. Async is a gift from the *environment* (browser / Node): the Web APIs handle slow work, the callback & microtask queues hold the results, and the **event loop** pushes them back onto the stack once it's empty. That's why JS is non-blocking even though it's single-threaded.

### Promises
A promise is a placeholder for a value that isn't ready yet. Three states: **pending → fulfilled / rejected**. Chaining `.then()` keeps the code flat and readable instead of falling into *callback hell*.

### async / await
`await` pauses the function until the promise resolves and hands back the value; `try / catch` catches a rejection. Cleaner than `.then` / `.catch`.

### this, bind
`this` refers to the object that **calls** the function. Storing a bare method loses that context — `.bind(obj)` locks it back in.

### Modules
- **ES6 Modules** — `import` / `export` (modern, browser + Node)
- **CommonJS** — `require` / `module.exports` (Node's original system)

Both split code into separate, shareable files.

### Iterators & Generators
A generator (`function*` + `yield`) is an easy way to build an iterator. Each `.next()` runs step-by-step up to the next `yield` and returns `{ value, done }`. When the yields finish, `done` becomes `true`.

---

**Next:** React ⚛️

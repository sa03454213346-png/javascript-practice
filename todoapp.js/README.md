# Todo App

A clean, persistent todo list built with **vanilla JavaScript** — no frameworks, no libraries. Add tasks, delete them, and they stay saved even after you close the tab.

**Live demo:** https://sa03454213346-png.github.io/javascript-practice/todoapp.js/

## Features

- Add a task with the button **or** the Enter key
- Delete any task
- Input validation — empty or spaces-only input is ignored
- **Saves to `localStorage`** — tasks survive a page refresh
- Friendly empty state ("No tasks yet") when the list is clear
- Responsive, modern UI with a subtle entrance animation

## The core idea

The **array is the single source of truth**. Every change follows one rule:

> **Change the array → re-render.**

- `render()` wipes the list (`ul.innerHTML = ""`) and rebuilds it from the array every time — so the screen always matches the data.
- Add = `push` → render. Delete = `splice` → render.
- `localStorage` keeps the array between sessions: the array is turned into text to save (`JSON.stringify`) and back into an array to load (`JSON.parse`).

## Tech

- HTML, CSS, vanilla JavaScript
- DOM API — `createElement`, `addEventListener`, `querySelector`
- `localStorage` for persistence

## What I learned

- The array-as-memory + `render()` pattern
- Why we stringify/parse when using `localStorage` (it only stores text)
- Sharing one function (`addTask`) between a click and a keypress (DRY)
- CSS flexbox, gradients, transitions, and keyframe animation

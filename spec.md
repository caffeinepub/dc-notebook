# DC Notebook

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Notes registration app with a limit of 10 saved notes
- Each note has a title and body content
- Ability to create, view, edit, and delete notes
- Minimalist design with a notebook and tablet background image
- App name: DC Notebook

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend
- `Note` type: `{ id: Nat; title: Text; body: Text; createdAt: Int }`
- `addNote(title: Text, body: Text) -> Result<Note, Text>` — fails if 10 notes already exist
- `getNotes() -> [Note]` — returns all notes sorted by creation date descending
- `updateNote(id: Nat, title: Text, body: Text) -> Result<Note, Text>`
- `deleteNote(id: Nat) -> Result<(), Text>`

### Frontend
- Background image: notebook and tablet illustration (minimalist style)
- Header with app name "DC Notebook"
- Notes grid/list showing all saved notes (max 10)
- Button to add a new note (disabled when 10 notes reached, with a message)
- Modal/sheet to create or edit a note (title + body inputs)
- Delete button per note card
- Empty state when no notes exist
- Note count indicator (e.g. "3 / 10 notas")

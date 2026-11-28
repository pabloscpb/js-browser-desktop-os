Browser Desktop OS Simulation (Vanilla JavaScript)

Simulates a lightweight desktop environment in the browser using HTML, CSS, and vanilla JavaScript backed by localStorage:
- Desktop & window management: Draggable/layered windows with dynamic z-index focus handling, confirmation prompts on unsaved changes, and a recycle bin with restore and delete actions.
- Text & pixel-art editors: Creates and edits .txt notes and 8x8 pixel-art (.img) grids with brush, eraser, and flood-fill bucket tools.
- Storage quota meter: Tracks byte usage across active and trashed files against a 1,000-byte simulated quota and renders usage on an HTML5 canvas.

Notes and dependencies:
- Requires the accompanying stylesheet (css/style.css) and icon/image assets under imagenes/ for full visual rendering.

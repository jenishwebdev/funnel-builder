# Funnel Builder — Cartpanda Front-end Engineer Practical Test

A visual drag-and-drop funnel builder for creating sales funnels with upsells, downsells, and order pages. Built with React, TypeScript, React Flow, and Tailwind CSS.


### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:

    ```bash
    npm install
    ```

2. Run the development server:

    ```bash
    npm run dev
    ```

3. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)


## 🏗️ Architecture Decisions

### Technology Stack

- **React 19** + **TypeScript**: Type-safe, modern React development
- **React Flow**: Industry-standard library for node-based editors
- **Tailwind CSS**: Utility-first CSS for rapid UI development
- **Vite**: Fast build tool and dev server

### State Management

- **React Flow's built-in state**: Uses `useNodesState` and `useEdgesState` hooks for node/edge management
- **localStorage**: Simple persistence without external state management library
- **Refs for counters**: Uses `useRef` for upsell/downsell counters to avoid unnecessary re-renders

### Design Decisions

1. **React Flow over custom implementation**: Chose React Flow for its battle-tested drag-and-drop, pan/zoom, and connection handling. This allows focusing on business logic rather than low-level canvas interactions.

2. **TypeScript throughout**: Full type safety helps catch errors early and improves developer experience.

3. **Component-based architecture**: Each component has a single responsibility:
   - `Canvas`: Orchestrates React Flow, handles persistence, validation
   - `FunnelNode`: Renders individual nodes with proper styling
   - `Palette`: Manages draggable node templates
   - `ValidationPanel`: Displays validation results

4. **Visual feedback**: 
   - Color-coded node types for quick recognition
   - Invalid state highlighting (red border)
   - Clear validation messages
   - Icons for each node type


### What We'd Improve Next

1. **Undo/Redo Stack**: Implement command pattern for undo/redo functionality
2. **Better Keyboard Shortcuts**: More comprehensive keyboard navigation
3. **Node Templates**: Save and reuse common node configurations
4. **Funnel Templates**: Pre-built funnel templates (e.g., "Standard Upsell Funnel")
5. **Export Formats**: Export to PNG/SVG for documentation
6. **Performance**: Virtualization for very large funnels (100+ nodes)




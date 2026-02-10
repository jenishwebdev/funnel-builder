import React from "react";
import {
  nodeTemplates,
  paletteColors,
  nodeIcons,
} from "../../constants/nodeConfig";

export default function Palette() {
  function onDragStart(event: React.DragEvent, nodeType: string) {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  }

  return (
    <aside className="w-64 p-4 border-r border-gray-200 bg-white shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Node Palette
        </h2>
        <p className="text-xs text-gray-500">Drag nodes to canvas</p>
      </div>
      <div className="flex flex-col gap-2">
        {nodeTemplates.map((t) => (
          <div
            key={t.type}
            className={`p-3 rounded-lg border ${paletteColors[t.type]} font-medium cursor-grab active:cursor-grabbing shadow-sm hover:shadow transition-colors`}
            draggable
            onDragStart={(e) => onDragStart(e, t.type)}
            role="button"
            tabIndex={0}
            aria-label={`Drag ${t.label}`}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{nodeIcons[t.type]}</span>
              <span>{t.label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <div className="text-xs font-semibold text-amber-900 mb-1">💡 Tips</div>
        <ul className="text-xs text-amber-800 space-y-1 list-disc list-inside">
          <li>Drag nodes to move</li>
          <li>Connect with handles</li>
          <li>Delete with Delete key</li>
        </ul>
      </div>
    </aside>
  );
}

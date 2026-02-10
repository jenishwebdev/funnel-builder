import { Handle, Position } from "reactflow";
import type { NodeProps } from "reactflow";
import type { FunnelNodeData } from "../../types";
import {
  nodeIcons,
  nodeColors,
  buttonLabels,
  buttonColors,
} from "../../constants/nodeConfig";

export default function FunnelNode({ data }: NodeProps<FunnelNodeData>) {
  const { title, type } = data;
  const icon = nodeIcons[type] || "📄";
  const colorClass = nodeColors[type] || "bg-gray-50 border-gray-200";
  const buttonLabel = buttonLabels[type] || "Continue";

  return (
    <div
      role="group"
      aria-label={`${title} node`}
      className={`bg-white rounded-lg shadow-md border-2 p-4 w-48 transition-all ${colorClass}`}
    >
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xl shrink-0"
          aria-hidden="true"
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-gray-900 truncate">
            {title}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-200">
        <button
          className={`w-full px-3 py-2 ${buttonColors[type] || "bg-blue-500 hover:bg-blue-600"} text-white text-xs font-medium rounded-md transition-colors shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1`}
          aria-label={`${buttonLabel} button for ${title}`}
          tabIndex={-1}
          disabled
        >
          {buttonLabel}
        </button>
      </div>

      <Handle
        type="target"
        position={Position.Left}
        id="target"
        className="w-3! h-3! bg-indigo-500! border-2! border-white! shadow-sm!"
        aria-label={`Connection point for ${title}`}
      />
      {type !== "thankyou" && (
        <Handle
          type="source"
          position={Position.Right}
          id="source"
          className="w-3! h-3! bg-indigo-500! border-2! border-white! shadow-sm!"
          aria-label={`Connection point from ${title}`}
        />
      )}
    </div>
  );
}

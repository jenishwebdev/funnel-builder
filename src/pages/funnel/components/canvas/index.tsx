import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ConnectionLineType,
} from "reactflow";
import "reactflow/dist/style.css";
import FunnelNode from "../FunnelNode";
import ValidationPanel from "../ValidationPanel";
import { useCanvas } from "./useCanvas";
import type { NodeCounters } from "../../types";

const nodeTypes = { funnelNode: FunnelNode };

interface CanvasProps {
  countersRef: React.MutableRefObject<NodeCounters>;
}

export default function Canvas({ countersRef }: CanvasProps) {
  const {
    reactFlowWrapper,
    setReactFlowInstance,
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    validation,
    onConnect,
    onDragOver,
    onDrop,
    exportJSON,
    importJSON,
  } = useCanvas(countersRef);

  return (
    <div className="flex-1 relative overflow-hidden" ref={reactFlowWrapper}>
      <ValidationPanel validation={validation} nodeCount={nodes.length} />
      <div className="h-full flex flex-col bg-gray-50">
        <div className="p-3 border-b border-gray-200 flex items-center gap-3 bg-white shadow-sm">
          <button
            onClick={exportJSON}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md shadow-sm transition-colors text-sm"
          >
            Export JSON
          </button>
          <label className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-md shadow-sm transition-colors cursor-pointer text-sm">
            Import JSON
            <input
              type="file"
              accept="application/json"
              onChange={(e) => e.target.files && importJSON(e.target.files[0])}
              className="hidden"
            />
          </label>
          <div className="flex-1"></div>
          <div className="text-xs text-gray-600 font-medium">
            Drag nodes from palette to canvas
          </div>
        </div>

        <div className="flex-1 min-h-0">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            connectionLineType={ConnectionLineType.SmoothStep}
            style={{ width: "100%", height: "100%" }}
            attributionPosition="bottom-left"
          >
            <Background gap={20} size={1} color="#e5e7eb" />
            <Controls className="bg-white border border-gray-300 rounded-lg shadow-sm" />
            <MiniMap
              className="bg-white border border-gray-300 rounded-lg shadow-sm"
              nodeColor={(node) => {
                const type = (node.data as any)?.type;
                const colors: Record<string, string> = {
                  sales: "#60a5fa",
                  order: "#34d399",
                  upsell: "#a78bfa",
                  downsell: "#fb923c",
                  thankyou: "#9ca3af",
                };
                return colors[type] || "#9ca3af";
              }}
            />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

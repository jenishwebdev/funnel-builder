import { useCallback, useRef, useEffect, useState, useMemo } from "react";
import { addEdge, useNodesState, useEdgesState, MarkerType } from "reactflow";
import type { ReactFlowInstance, Connection } from "reactflow";
import type { NodeCounters, ValidationResult } from "../../types";

const initialNodes: any[] = [];
const initialEdges: any[] = [];

export function useCanvas(countersRef: React.MutableRefObject<NodeCounters>) {
  const reactFlowWrapper = useRef<HTMLDivElement | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [validation, setValidation] = useState<ValidationResult>({
    orphanIds: [],
    thankyouOutgoing: [],
    salesInvalid: [],
  });

  useEffect(() => {
    const saved = localStorage.getItem("funnel");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.nodes) setNodes(parsed.nodes);
        if (parsed.edges) setEdges(parsed.edges);
        // Restore counters if present
        if (parsed.counters && typeof parsed.counters === "object") {
          countersRef.current = {
            upsell:
              typeof parsed.counters.upsell === "number"
                ? parsed.counters.upsell
                : 0,
            downsell:
              typeof parsed.counters.downsell === "number"
                ? parsed.counters.downsell
                : 0,
          };
        }
      } catch (e) {
        console.error("Failed to load from localStorage:", e);
      }
    }

    setHasHydrated(true);
  }, [setNodes, setEdges, countersRef]);

  function getNextSequenceNumber(kind: "upsell" | "downsell") {
    const re =
      kind === "upsell" ? /^Upsell\s+(\d+)\s*$/i : /^Downsell\s+(\d+)\s*$/i;
    let max = 0;
    for (const n of nodes) {
      if (n?.data?.type !== kind) continue;
      const title = String(n?.data?.title ?? "");
      const m = title.match(re);
      if (!m) continue;
      const num = Number(m[1]);
      if (Number.isFinite(num) && num > max) max = num;
    }
    return max + 1;
  }

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem(
        "funnel",
        JSON.stringify({ nodes, edges, counters: countersRef.current }),
      );
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  }, [nodes, edges, countersRef, hasHydrated]);

  const computedValidation = useMemo(() => {
    const incomingMap: Record<string, number> = {};
    const outgoingMap: Record<string, number> = {};
    nodes.forEach((n: any) => {
      incomingMap[n.id] = 0;
      outgoingMap[n.id] = 0;
    });
    edges.forEach((e: any) => {
      if (incomingMap[e.target] !== undefined) incomingMap[e.target] += 1;
      if (outgoingMap[e.source] !== undefined) outgoingMap[e.source] += 1;
    });

    const orphanIds = nodes
      .filter(
        (n: any) =>
          incomingMap[n.id] === 0 &&
          outgoingMap[n.id] === 0 &&
          n.data?.type !== "sales",
      )
      .map((n: any) => n.id);

    const thankyouOutgoing = nodes
      .filter((n: any) => n.data?.type === "thankyou" && outgoingMap[n.id] > 0)
      .map((n: any) => n.id);

    // Sales page validation: should have exactly one outgoing edge to Order Page
    const salesInvalid = nodes
      .filter((n: any) => {
        if (n.data?.type !== "sales") return false;
        const outgoingCount = outgoingMap[n.id];
        if (outgoingCount !== 1) return true; // Must have exactly 1 outgoing

        // Check if the outgoing edge goes to an Order Page
        const outgoingEdge = edges.find((e: any) => e.source === n.id);
        if (!outgoingEdge) return true;

        const targetNode = nodes.find(
          (target: any) => target.id === outgoingEdge.target,
        );
        return targetNode?.data?.type !== "order"; // Must connect to Order Page
      })
      .map((n: any) => n.id);

    return { orphanIds, thankyouOutgoing, salesInvalid };
  }, [nodes, edges]);

  useEffect(() => {
    setValidation(computedValidation);
  }, [computedValidation]);

  const onConnect = useCallback(
    (params: Connection) => {
      const sourceNode = nodes.find((n) => n.id === params.source);
      if (!sourceNode) return;
      if (sourceNode.data?.type === "thankyou") {
        return;
      }

      setEdges((eds) =>
        addEdge(
          {
            ...params,
            markerEnd: { type: MarkerType.ArrowClosed },
            style: { strokeWidth: 2, stroke: "#6366f1" },
          },
          eds,
        ),
      );
    },
    [edges, nodes, setEdges, setNodes],
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      if (!reactFlowWrapper.current || !reactFlowInstance) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      let label = type;
      if (type === "upsell") {
        const next = getNextSequenceNumber("upsell");
        countersRef.current.upsell = next;
        label = `Upsell ${next}`;
      } else if (type === "downsell") {
        const next = getNextSequenceNumber("downsell");
        countersRef.current.downsell = next;
        label = `Downsell ${next}`;
      } else if (type === "sales") {
        label = "Sales Page";
      } else if (type === "order") {
        label = "Order Page";
      } else if (type === "thankyou") {
        label = "Thank You";
      }

      const newNode = {
        id: `${type}-${+new Date()}`,
        type: "funnelNode",
        position,
        data: { title: label, type },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, countersRef, setNodes, nodes],
  );

  function exportJSON() {
    try {
      const data = {
        nodes,
        edges,
        counters: countersRef.current,
        version: "1.0",
        exportedAt: new Date().toISOString(),
      };
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `funnel-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
    }
  }

  function importJSON(file: File) {
    if (!file) {
      console.warn("No file selected");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result);
        if (!text || text.trim() === "") {
          console.warn("File is empty");
          return;
        }

        const parsed = JSON.parse(text);

        // Validate the structure
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid file format");
        }

        // Import nodes
        if (Array.isArray(parsed.nodes)) {
          setNodes(parsed.nodes);
        } else if (parsed.nodes) {
          console.warn("Invalid nodes format in file");
          return;
        }

        // Import edges
        if (Array.isArray(parsed.edges)) {
          setEdges(parsed.edges);
        } else if (parsed.edges) {
          console.warn("Invalid edges format in file");
          return;
        }

        // Restore counters if present
        if (parsed.counters && typeof parsed.counters === "object") {
          countersRef.current = {
            upsell:
              typeof parsed.counters.upsell === "number"
                ? parsed.counters.upsell
                : 0,
            downsell:
              typeof parsed.counters.downsell === "number"
                ? parsed.counters.downsell
                : 0,
          };
        } else {
          // Reset counters if not in file
          countersRef.current = { upsell: 0, downsell: 0 };
        }
      } catch (error) {
        console.error("Import error:", error);
      }
    };

    reader.onerror = () => {
      console.error("Failed to read file");
    };

    reader.readAsText(file);
  }

  return {
    reactFlowWrapper,
    reactFlowInstance,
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
  };
}

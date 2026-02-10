import { useRef } from "react";
import Palette from "./components/Palette";
import Canvas from "./components/canvas";
import type { NodeCounters } from "./types";

export default function FunnelPage() {
  const countersRef = useRef<NodeCounters>({ upsell: 0, downsell: 0 });

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Palette />
      <Canvas countersRef={countersRef} />
    </div>
  );
}

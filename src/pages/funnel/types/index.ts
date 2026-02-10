export type NodeType = "sales" | "order" | "upsell" | "downsell" | "thankyou";

export interface FunnelNodeData {
  title: string;
  type: NodeType;
  invalid?: boolean;
  primaryButtonLabel?: string;
}

export interface ValidationResult {
  orphanIds: string[];
  thankyouOutgoing: string[];
  salesInvalid: string[];
}

export interface NodeCounters {
  upsell: number;
  downsell: number;
}

export interface FunnelState {
  nodes: any[];
  edges: any[];
}

export interface NodeTemplate {
  type: string;
  label: string;
}

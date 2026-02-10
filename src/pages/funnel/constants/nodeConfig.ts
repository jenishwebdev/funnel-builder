import type { NodeTemplate } from "../types";

export const nodeIcons: Record<string, string> = {
  sales: "📄",
  order: "🛒",
  upsell: "⬆️",
  downsell: "⬇️",
  thankyou: "✅",
};

export const nodeColors: Record<string, string> = {
  sales: "bg-blue-50 border-blue-200",
  order: "bg-green-50 border-green-200",
  upsell: "bg-purple-50 border-purple-200",
  downsell: "bg-orange-50 border-orange-200",
  thankyou: "bg-gray-50 border-gray-200",
};

export const buttonLabels: Record<string, string> = {
  sales: "Learn More",
  order: "Buy Now",
  upsell: "Add to Order",
  downsell: "Get This Instead",
  thankyou: "Continue",
};

export const nodeTypeLabels: Record<string, string> = {
  sales: "Sales Page",
  order: "Order Page",
  upsell: "Upsell",
  downsell: "Downsell",
  thankyou: "Thank You",
};

export const minimapColors: Record<string, string> = {
  sales: "#3b82f6",
  order: "#10b981",
  upsell: "#8b5cf6",
  downsell: "#f97316",
  thankyou: "#6b7280",
};

export const nodeTemplates: NodeTemplate[] = [
  { type: "sales", label: "Sales Page" },
  { type: "order", label: "Order Page" },
  { type: "upsell", label: "Upsell" },
  { type: "downsell", label: "Downsell" },
  { type: "thankyou", label: "Thank You" },
];

export const paletteColors: Record<string, string> = {
  sales: "bg-blue-100 hover:bg-blue-200 border-blue-300 text-blue-800",
  order: "bg-green-100 hover:bg-green-200 border-green-300 text-green-800",
  upsell: "bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-800",
  downsell:
    "bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-800",
  thankyou: "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-800",
};

export const buttonColors: Record<string, string> = {
  sales: "bg-blue-500 hover:bg-blue-600",
  order: "bg-green-500 hover:bg-green-600",
  upsell: "bg-purple-500 hover:bg-purple-600",
  downsell: "bg-orange-500 hover:bg-orange-600",
  thankyou: "bg-gray-500 hover:bg-gray-600",
};

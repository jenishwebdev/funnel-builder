interface ValidationPanelProps {
  validation: any;
  nodeCount: number;
}

export default function ValidationPanel({
  validation,
  nodeCount,
}: ValidationPanelProps) {
  const {
    orphanIds = [],
    thankyouOutgoing = [],
    salesInvalid = [],
  } = validation || {};
  const total =
    orphanIds.length + thankyouOutgoing.length + salesInvalid.length;

  if (nodeCount === 0) {
    return null;
  }

  if (total === 0) {
    return (
      <div className="absolute right-4 top-4 w-72 bg-green-50 border border-green-200 rounded-lg shadow-md p-4 z-20">
        <div className="flex items-center gap-2">
          <span className="text-xl">✅</span>
          <div className="font-semibold text-green-800">All Valid</div>
        </div>
        <div className="mt-2 text-sm text-green-700">
          Your funnel is properly configured!
        </div>
      </div>
    );
  }

  return (
    <div className="absolute right-4 top-4 w-80 bg-white border border-gray-200 rounded-lg shadow-md p-4 z-20">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">⚠️</span>
          <div className="font-semibold text-gray-900">Validation Issues</div>
        </div>
        <div className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">
          {total} {total === 1 ? "issue" : "issues"}
        </div>
      </div>

      <div className="space-y-2">
        {orphanIds.length > 0 && (
          <div className="p-2 bg-amber-50 border border-amber-200 rounded">
            <div className="text-sm font-medium text-amber-900">
              ⚠️ {orphanIds.length} Orphan Node{orphanIds.length > 1 ? "s" : ""}
            </div>
            <div className="text-xs text-amber-800 mt-1">
              Node{orphanIds.length > 1 ? "s" : ""} with no connections
            </div>
          </div>
        )}
        {thankyouOutgoing.length > 0 && (
          <div className="p-2 bg-red-50 border border-red-200 rounded">
            <div className="text-sm font-medium text-red-900">
              ❌ {thankyouOutgoing.length} "Thank You" Node
              {thankyouOutgoing.length > 1 ? "s" : ""} with Outgoing Edges
            </div>
            <div className="text-xs text-red-800 mt-1">
              "Thank You" pages should not have outgoing connections
            </div>
          </div>
        )}
        {salesInvalid.length > 0 && (
          <div className="p-2 bg-red-50 border border-red-200 rounded">
            <div className="text-sm font-medium text-red-900">
              ❌ {salesInvalid.length} Sales Page
              {salesInvalid.length > 1 ? "s" : ""} Invalid
            </div>
            <div className="text-xs text-red-800 mt-1">
              Sales pages should have exactly one outgoing edge to Order Page
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

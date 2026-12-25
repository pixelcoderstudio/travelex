import { Grid2X2, List, Map } from "lucide-react";

export type CollectionView = "grid" | "list" | "atlas";
export default function ViewToggle({
  value,
  onChange,
  atlas = false,
}: {
  value: CollectionView;
  onChange: (value: CollectionView) => void;
  atlas?: boolean;
}) {
  const views = atlas
    ? [
        { value: "grid" as const, label: "Grid view", icon: Grid2X2 },
        { value: "atlas" as const, label: "Atlas view", icon: Map },
      ]
    : [
        { value: "grid" as const, label: "Grid view", icon: Grid2X2 },
        { value: "list" as const, label: "List view", icon: List },
      ];
  return (
    <div
      className="collection-view-toggle"
      role="group"
      aria-label="Collection display"
    >
      {views.map((view) => (
        <button
          type="button"
          key={view.value}
          aria-label={view.label}
          aria-pressed={value === view.value}
          onClick={() => onChange(view.value)}
          title={view.label}
        >
          <view.icon size={17} />
        </button>
      ))}
    </div>
  );
}

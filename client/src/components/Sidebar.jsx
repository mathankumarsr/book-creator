import { useDrag } from "react-dnd";

const COMPONENTS = [
  {
    type: "Text",
    label: "Text",
    icon: "T",
  },
  {
    type: "Image",
    label: "Image",
    icon: "▧",
  },
  {
    type: "Video",
    label: "Video",
    icon: "▶",
  },
  {
    type: "Audio",
    label: "Audio",
    icon: "♫",
  },
  {
    type: "LiveData",
    label: "Live Data",
    icon: "◉",
  },
];

function SidebarItem({ component }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "NEW_WIDGET",

    item: {
      dndType: "NEW_WIDGET",
      widgetType: component.type,
    },

    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`
        flex cursor-grab items-center gap-3
        rounded-lg border border-gray-200
        bg-white px-4 py-3
        shadow-sm transition
        hover:border-blue-400
        hover:bg-blue-50
        active:cursor-grabbing
        ${isDragging ? "opacity-40" : "opacity-100"}
      `}
    >
      <div
        className="
          flex h-9 w-9 items-center
          justify-center rounded-md
          bg-gray-100 font-semibold
          text-gray-700
        "
      >
        {component.icon}
      </div>

      <span className="text-sm font-medium text-gray-700">
        {component.label}
      </span>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-54 shrink-0 border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-5 py-5">
        <h2 className="text-lg font-semibold text-gray-900">Components</h2>

        <p className="mt-1 text-xs text-gray-500">
          Drag a component onto the page
        </p>
      </div>

      <div className="space-y-3 p-4">
        {COMPONENTS.map((component) => (
          <SidebarItem key={component.type} component={component} />
        ))}
      </div>
    </aside>
  );
}

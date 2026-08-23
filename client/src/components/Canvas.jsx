import { useDrop } from "react-dnd";

import Widget from "./Widget";

export default function Canvas({
  widgets,
  selectedWidget,
  onSelectWidget,
  onAddWidget,
  onMoveWidget,
  onUpdateWidget,
  onDeleteWidget,
}) {
  const [{ isOver, canDrop }, drop] = useDrop(
    () => ({
      accept: ["NEW_WIDGET", "EXISTING_WIDGET"],

      drop: (item, monitor) => {
        const clientOffset = monitor.getClientOffset();

        if (!clientOffset) {
          return;
        }

        const canvas = document.getElementById("editor-canvas");

        if (!canvas) {
          return;
        }

        const rect = canvas.getBoundingClientRect();

        const x = clientOffset.x - rect.left;

        const y = clientOffset.y - rect.top;

        if (item.dndType === "NEW_WIDGET") {
          onAddWidget(item.widgetType, x, y);
          return;
        }

        if (item.dndType === "EXISTING_WIDGET") {
          onMoveWidget(item.id, x - item.grabOffsetX, y - item.grabOffsetY);
        }
      },

      collect: (monitor) => ({
        isOver: monitor.isOver({
          shallow: true,
        }),

        canDrop: monitor.canDrop(),
      }),
    }),
    [onAddWidget, onMoveWidget],
  );

  const canvasActive = isOver && canDrop;

  return (
    <div className="flex-1 overflow-auto bg-gray-100">
      <div className="flex min-h-full justify-center p-8">
        <div
          ref={drop}
          id="editor-canvas"
          className={`
            relative h-[1000px] w-[800px]
            shrink-0 overflow-hidden
            bg-white shadow-2xl
            transition-all
            ${canvasActive ? "ring-4 ring-blue-400 ring-opacity-40" : ""}
          `}
        >
          {widgets.map((widget) => (
            <Widget
              key={widget.id}
              widget={widget}
              selected={selectedWidget === widget.id}
              onSelect={onSelectWidget}
              onUpdate={onUpdateWidget}
              onDelete={onDeleteWidget}
            />
          ))}

          {widgets.length === 0 && (
            <div
              className="
                pointer-events-none
                absolute inset-0
                flex items-center
                justify-center
              "
            >
              <div className="text-center">
                <div
                  className="
                    mx-auto mb-3 flex h-14 w-14
                    items-center justify-center
                    rounded-full bg-gray-100
                    text-2xl text-gray-400
                  "
                >
                  +
                </div>

                <p className="text-sm font-medium text-gray-500">
                  Drag a component here
                </p>

                <p className="mt-1 text-xs text-gray-400">800 × 1000 px</p>
              </div>
            </div>
          )}

          {canvasActive && (
            <div
              className="
                pointer-events-none
                absolute inset-x-0 top-4
                mx-auto w-fit
                rounded-full
                bg-blue-600 px-4 py-2
                text-xs font-medium
                text-white shadow-lg
              "
            >
              Drop component here
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

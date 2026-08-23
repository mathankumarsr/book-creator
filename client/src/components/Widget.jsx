import { useDrag } from "react-dnd";

import WidgetRenderer from "./WidgetRenderer";

export default function Widget({
  widget,
  selected,
  onSelect,
  onUpdate,
  onDelete,
}) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "EXISTING_WIDGET",

    item: (monitor) => {
      console.log(monitor.getItem(), "monitor.getItem()", monitor);

      const sourceOffset = monitor.getInitialSourceClientOffset();

      const clientOffset = monitor.getInitialClientOffset();

      let grabOffsetX = 20;
      let grabOffsetY = 20;

      if (sourceOffset && clientOffset) {
        grabOffsetX = clientOffset.x - sourceOffset.x;

        grabOffsetY = clientOffset.y - sourceOffset.y;
      }

      return {
        dndType: "EXISTING_WIDGET",

        id: widget.id,

        grabOffsetX,

        grabOffsetY,
      };
    },

    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      onClick={(event) => {
        event.stopPropagation();

        onSelect(widget.id);
      }}
      style={{
        left: widget.x,
        top: widget.y,
        width: widget.width,
        height: widget.height,
      }}
      className={`
        absolute cursor-move
        ${isDragging ? "opacity-40" : "opacity-100"}
      `}
    >
      <WidgetRenderer
        widget={widget}
        selected={selected}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    </div>
  );
}

export default function WidgetRenderer({
  widget,
  selected,
  onUpdate,
  onDelete,
}) {
  const updateMediaFile = (event, mediaType) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    onUpdate(widget.id, {
      url: URL.createObjectURL(file),
      fileName: file.name,
      mediaType,
    });

    event.target.value = "";
  };

  const deleteWidget = (event) => {
    event.stopPropagation();

    onDelete(widget.id);
  };

  if (widget.type === "Text") {
    return (
      <div
        className={`
          relative h-full w-full
          rounded border
          bg-white
          ${selected ? "border-2 border-blue-500" : "border-gray-200"}
        `}
      >
        {selected && (
          <button
            onClick={deleteWidget}
            onMouseDown={(event) => event.stopPropagation()}
            className="
              absolute right-2 top-2 z-50
              flex h-7 w-7 items-center
              justify-center rounded-full
              bg-red-500 text-lg
              leading-none text-white
              shadow-md
              hover:bg-red-600
            "
          >
            ×
          </button>
        )}

        <textarea
          value={widget.props.text}
          onChange={(event) =>
            onUpdate(widget.id, {
              text: event.target.value,
            })
          }
          onClick={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          className="
            h-full w-full resize-none
            border-0 bg-transparent
            p-3 outline-none
          "
          style={{
            fontSize: widget.props.fontSize,
            color: widget.props.color,
          }}
        />
      </div>
    );
  }

  if (widget.type === "Image") {
    return (
      <div
        className={`
          relative h-full w-full
          overflow-hidden rounded
          bg-gray-100
          ${selected ? "border-2 border-blue-500" : "border border-gray-200"}
        `}
      >
        {selected && (
          <button
            onClick={deleteWidget}
            onMouseDown={(event) => event.stopPropagation()}
            className="
              absolute -right-3 -top-3 z-50
              flex h-7 w-7 items-center
              justify-center rounded-full
              bg-red-500 text-lg
              text-white shadow-md
              hover:bg-red-600
            "
          >
            ×
          </button>
        )}

        {widget.props.url ? (
          <img
            src={widget.props.url}
            alt="Book content"
            draggable={false}
            className="h-full w-full object-contain"
          />
        ) : (
          <label
            className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 text-sm text-gray-500"
            onClick={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <span>Choose an image</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => updateMediaFile(event, "image")}
            />
          </label>
        )}

        {selected && widget.props.url && (
          <label
            className="absolute bottom-2 left-2 cursor-pointer rounded bg-black/60 px-2 py-1 text-xs text-white"
            onClick={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            Replace image
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => updateMediaFile(event, "image")}
            />
          </label>
        )}
      </div>
    );
  }

  if (widget.type === "Video") {
    return (
      <div
        className={`
          relative h-full w-full
          overflow-hidden rounded
          bg-gray-100
          ${selected ? "border-2 border-blue-500" : "border border-gray-200"}
        `}
      >
        {selected && (
          <button
            onClick={deleteWidget}
            onMouseDown={(event) => event.stopPropagation()}
            className="
              absolute right-2 top-2 z-50
              flex h-7 w-7 items-center
              justify-center rounded-full
              bg-red-500 text-lg
              text-white shadow-md
              hover:bg-red-600
            "
          >
            ×
          </button>
        )}

        {widget.props.url ? (
          <video
            src={widget.props.url}
            controls
            className="h-full w-full object-contain"
            onMouseDown={(event) => event.stopPropagation()}
          />
        ) : (
          <label
            className="flex h-full w-full cursor-pointer items-center justify-center text-sm text-gray-400"
            onClick={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            Choose a video
            <input
              type="file"
              accept="video/*"
              className="sr-only"
              onChange={(event) => updateMediaFile(event, "video")}
            />
          </label>
        )}

        {selected && widget.props.url && (
          <label
            className="absolute bottom-2 left-2 cursor-pointer rounded bg-black/60 px-2 py-1 text-xs text-white"
            onClick={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            Replace video
            <input
              type="file"
              accept="video/*"
              className="sr-only"
              onChange={(event) => updateMediaFile(event, "video")}
            />
          </label>
        )}
      </div>
    );
  }

  if (widget.type === "Audio") {
    return (
      <div
        className={`
          relative flex h-full w-full
          items-center rounded
          bg-gray-50 p-3
          ${selected ? "border-2 border-blue-500" : "border border-gray-200"}
        `}
      >
        {selected && (
          <button
            onClick={deleteWidget}
            onMouseDown={(event) => event.stopPropagation()}
            className="
              absolute -right-3 -top-3 z-50
              flex h-7 w-7 items-center
              justify-center rounded-full
              bg-red-500 text-white shadow-md
            "
          >
            ×
          </button>
        )}

        {widget.props.url ? (
          <audio
            controls
            src={widget.props.url}
            className="w-full"
            onMouseDown={(event) => event.stopPropagation()}
          />
        ) : (
          <label
            className="flex h-full w-full cursor-pointer items-center justify-center text-sm text-gray-400"
            onClick={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            Choose an audio file
            <input
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={(event) => updateMediaFile(event, "audio")}
            />
          </label>
        )}

        {selected && widget.props.url && (
          <label
            className="absolute bottom-2 left-2 cursor-pointer rounded bg-black/60 px-2 py-1 text-xs text-white"
            onClick={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            Replace audio
            <input
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={(event) => updateMediaFile(event, "audio")}
            />
          </label>
        )}
      </div>
    );
  }

  if (widget.type === "LiveData") {
    return (
      <div
        className={`
          relative h-full w-full
          rounded-xl bg-blue-50
          p-5
          ${selected ? "border-2 border-blue-500" : "border border-blue-100"}
        `}
      >
        {selected && (
          <button
            onClick={deleteWidget}
            onMouseDown={(event) => event.stopPropagation()}
            className="
              absolute -right-3 -top-3 z-50
              flex h-7 w-7 items-center
              justify-center rounded-full
              bg-red-500 text-white shadow-md
            "
          >
            ×
          </button>
        )}

        <p className="text-sm text-gray-500">{widget.props.label}</p>

        <p className="mt-2 text-3xl font-bold text-gray-900">
          {widget.props.value}
        </p>
      </div>
    );
  }

  return null;
}

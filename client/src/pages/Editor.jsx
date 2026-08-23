import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Canvas from "../components/Canvas";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Editor() {
  const [bookTitle, setBookTitle] = useState("My Book");

  const [pages, setPages] = useState([
    {
      id: "page-1",
      title: "Page 1",
      widgets: [],
    },
  ]);

  const [currentPageId, setCurrentPageId] = useState("page-1");

  const currentPage = pages.find((page) => page.id === currentPageId);

  const widgets = currentPage?.widgets ?? [];

  const updateCurrentPage = (changes) => {
    setPages((current) =>
      current.map((page) =>
        page.id === currentPageId ? { ...page, ...changes } : page,
      ),
    );
  };

  const [selectedWidget, setSelectedWidget] = useState(null);

  const addWidget = (type, x, y) => {
    const id = `${type}-${Date.now()}`;

    let width = 300;
    let height = 100;
    let props = {};

    switch (type) {
      case "Text":
        width = 350;
        height = 100;

        props = {
          text: "Click here to edit text",
          fontSize: 24,
          color: "#111827",
        };

        break;

      case "Image":
        width = 300;
        height = 200;

        props = {
          url: "",
        };

        break;

      case "Video":
        width = 400;
        height = 230;

        props = {
          url: "",
        };

        break;

      case "Audio":
        width = 350;
        height = 70;

        props = {
          url: "",
        };

        break;

      case "LiveData":
        width = 250;
        height = 120;

        props = {
          label: "Temperature",

          value: "28°C",
        };

        break;

      default:
        break;
    }

    const finalX = Math.max(0, Math.min(x, 800 - width));

    const finalY = Math.max(0, Math.min(y, 1000 - height));

    const newWidget = {
      id,
      type,
      x: finalX,
      y: finalY,
      width,
      height,
      props,
    };

    updateCurrentPage({
      widgets: [...widgets, newWidget],
    });

    setSelectedWidget(id);
  };

  const moveWidget = (id, x, y) => {
    updateCurrentPage({
      widgets: widgets.map((widget) => {
        if (widget.id !== id) {
          return widget;
        }

        const newX = Math.max(0, Math.min(x, 800 - widget.width));
        const newY = Math.max(0, Math.min(y, 1000 - widget.height));

        return {
          ...widget, x: newX, y: newY,
        };
      }),
    });
  };

  const updateWidget = (id, props) => {
    updateCurrentPage({
      widgets: widgets.map((widget) => {
        if (widget.id !== id) {
          return widget;
        }

        return {
          ...widget,
          props: {
            ...widget.props,
            ...props,
          },
        };
      }),
    });
  };

  const deleteWidget = (id) => {
    updateCurrentPage({
      widgets: widgets.filter((widget) => widget.id !== id),
    });

    setSelectedWidget(null);
  };

  const addPage = () => {
    const id = `page-${Date.now()}`;

    setPages((current) => [
      ...current,
      {
        id,
        title: `Page ${current.length + 1}`,
        widgets: [],
      },
    ]);

    setCurrentPageId(id);
    setSelectedWidget(null);
  };

  const saveBook = async () => {
    const book = {
      pageTitle: bookTitle,
      page_size_X: "800",
      page_size_Y: "1000",
      orientation: "portrait",
      pages,
      widgets,
    };

    const response = await axios.post("http://localhost:3000/api/books", book);
    if (response.status === 201) {
      setBookTitle("My Book");
      setPages([
        {
          id: "page-1",
          title: "Page 1",
          widgets: [],
        },
      ]);
      setCurrentPageId("page-1");
      setSelectedWidget(null);
      alert("Book saved successfully!");
    } else {
      alert("Failed to save book. Please try again.");
    }
  };

  return (
    <div className="flex h-screen flex-col bg-gray-100">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-5">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Home
          </Link>

          <input
            value={bookTitle}
            onChange={(event) => setBookTitle(event.target.value)}
            className="
              w-56 border-0
              bg-transparent
              text-lg font-semibold
              text-gray-900
              outline-none
              focus:ring-0
            "
          />

          <span
            className="
              rounded-full
              bg-gray-100
              px-3 py-1
              text-xs font-medium
              text-gray-500
            "
          >
            A4 · 800 × 1000
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={addPage}
            className="
              rounded-lg
              border border-blue-200
              bg-blue-50
              px-4 py-2
              text-sm font-medium
              text-blue-700
              hover:bg-blue-100
            "
          >
            + New Page
          </button>

          {selectedWidget && (
            <button
              onClick={() => deleteWidget(selectedWidget)}
              className="
                rounded-lg
                border border-red-200
                bg-red-50
                px-4 py-2
                text-sm font-medium
                text-red-600
                hover:bg-red-100
              "
            >
              Delete
            </button>
          )}

          <button
            onClick={saveBook}
            className="
              rounded-lg
              bg-blue-600
              px-5 py-2
              text-sm font-medium
              text-white
              shadow-sm
              hover:bg-blue-700
            "
          >
            Save Book
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="flex min-h-0 flex-1">
          <Sidebar />

          <div className="flex w-40 shrink-0 flex-col border-r border-gray-200 bg-white p-3">
            <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Pages
            </p>

            <div className="space-y-1">
              {pages.map((page, index) => (
                <button
                  key={page.id}
                  onClick={() => {
                    setCurrentPageId(page.id);
                    setSelectedWidget(null);
                  }}
                  className={`w-full rounded-md px-3 py-2 text-left text-sm ${page.id === currentPageId
                      ? "bg-blue-50 font-medium text-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                    }`}
                >
                  {index + 1}. {page.title || "Untitled page"}
                </button>
              ))}
            </div>
          </div>

          <Canvas
            widgets={widgets}
            selectedWidget={selectedWidget}
            onSelectWidget={setSelectedWidget}
            onAddWidget={addWidget}
            onMoveWidget={moveWidget}
            onUpdateWidget={updateWidget}
            onDeleteWidget={deleteWidget}
          />
        </div>
      </div>
    </div>
  );
}

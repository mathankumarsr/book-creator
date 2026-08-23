import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_BASE = "http://localhost:3000/api/books";

function resolveMimeType(widget) {
  const { fileName, mediaType } = widget.props;
  const ext = fileName?.split(".").pop()?.toLowerCase();

  const videoTypes = {
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
  };
  const audioTypes = { mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg" };

  if (mediaType === "video") return videoTypes[ext] || "video/mp4";
  if (mediaType === "audio") return audioTypes[ext] || "audio/mpeg";
  return mediaType;
}

function WidgetRenderer({ widget }) {
  const { type, props, x, y, width, height } = widget;

  const wrapperStyle = {
    position: "absolute",
    left: `${x}px`,
    top: `${y}px`,
    width: width ? `${width}px` : "auto",
    height: height ? `${height}px` : "auto",
  };

  switch (type) {
    case "Text":
      return (
        <div style={wrapperStyle}>
          <p
            style={{
              fontSize: props.fontSize ? `${props.fontSize}px` : "16px",
              color: props.color || "#000",
              margin: 0,
            }}
          >
            {props.text}
          </p>
        </div>
      );

    case "Image":
      return (
        <div style={wrapperStyle}>
          <img
            src={props.url}
            alt={props.fileName || "book image"}
            className="h-full w-full object-contain"
          />
        </div>
      );

    case "Video":
      return (
        <div style={wrapperStyle}>
          <video controls className="h-full w-full">
            <source src={props.url} type={resolveMimeType(widget)} />
            Your browser does not support video playback.
          </video>
        </div>
      );

    case "Audio":
      return (
        <div style={wrapperStyle}>
          <audio controls className="w-full">
            <source src={props.url} type={resolveMimeType(widget)} />
            Your browser does not support audio playback.
          </audio>
        </div>
      );

    case "LiveData":
      return (
        <div
          style={wrapperStyle}
          className="h-full w-full rounded-xl bg-blue-50 p-5"
        >
          <p className="text-sm text-gray-500">{props.label}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {props.value}
          </p>
        </div>
      );

    default:
      return (
        <div
          style={wrapperStyle}
          className="border border-dashed border-gray-300 p-2 text-xs text-gray-400"
        >
          Unsupported widget type: {type}
        </div>
      );
  }
}

export default function Reader() {
  const [books, setBooks] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBooks() {
      setLoading(true);
      try {
        const res = await fetch(API_BASE);
        if (!res.ok) throw new Error(`Failed to fetch books: ${res.status}`);
        const data = await res.json();
        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, []);

  const handleLoadBook = (bookId) => {
    setSelectedBookId(bookId);
    setCurrentPageIndex(0);
    const book = books.find((b) => b._id === bookId);
    setSelectedBook(book || null);
  };

  const currentPage = selectedBook?.pages?.[currentPageIndex];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex h-16 items-center justify-between border-b bg-white px-6">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Home
          </Link>
          <h1 className="text-lg font-semibold">Digital Book Reader</h1>
        </div>

        <select
          value={selectedBookId}
          onChange={(e) => handleLoadBook(e.target.value)}
          className="rounded border px-3 py-1.5 text-sm"
        >
          <option value="">Load Book / JSON</option>
          {books.map((book) => (
            <option key={book._id} value={book._id}>
              {book.pageTitle}
            </option>
          ))}
        </select>
      </header>

      <main className="flex flex-col items-center gap-4 p-10">
        {loading && <p className="text-gray-400">Loading books...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        <div className="relative h-[1000px] w-[800px] overflow-hidden bg-white shadow-2xl">
          {!selectedBook && !loading && (
            <div className="flex h-full items-center justify-center">
              <p className="text-gray-400">Select a book to begin reading</p>
            </div>
          )}

          {currentPage &&
            currentPage.widgets.map((widget) => (
              <WidgetRenderer key={widget._id || widget.id} widget={widget} />
            ))}
        </div>

        {selectedBook && selectedBook.pages.length > 1 && (
          <div className="flex gap-2">
            <button
              disabled={currentPageIndex === 0}
              onClick={() => setCurrentPageIndex((i) => i - 1)}
              className="rounded border px-3 py-1 text-sm disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-sm text-gray-500">
              Page {currentPageIndex + 1} of {selectedBook.pages.length}
            </span>
            <button
              disabled={currentPageIndex === selectedBook.pages.length - 1}
              onClick={() => setCurrentPageIndex((i) => i + 1)}
              className="rounded border px-3 py-1 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

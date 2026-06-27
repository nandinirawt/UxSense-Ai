import { useRef, useState } from "react";
import { UploadCloud, ImageIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScreenshotUpload() {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([]);

  const addFiles = (list) => {
    const accepted = Array.from(list).filter((f) => /\.(png|jpe?g)$/i.test(f.name));
    setFiles((prev) => [...prev, ...accepted].slice(0, 6));
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-4 py-7 text-center transition-colors",
          dragging ? "border-primary bg-accent" : "border-border bg-secondary/40 hover:bg-secondary"
        )}
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-card text-primary shadow-xs">
          <UploadCloud className="h-5 w-5" />
        </span>
        <p className="mt-3 text-sm font-medium text-foreground">
          Drag &amp; drop screenshots, or <span className="text-primary">browse</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">PNG, JPG or JPEG · up to 6 files</p>
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        If your website is under development, upload screenshots instead.
      </p>

      {files.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1 text-xs text-foreground"
            >
              <ImageIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="max-w-[140px] truncate">{f.name}</span>
              <button
                type="button"
                onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                className="text-muted-foreground hover:text-destructive"
                aria-label={`Remove ${f.name}`}
              >
                <X className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

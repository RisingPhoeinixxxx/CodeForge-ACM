import React from "react";

const OutputPanel = ({ output, error }) => {
  return (
    <div className="bg-card border border-border/20 rounded-lg h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/20">
        <h3 className="font-medium">Output</h3>
        <button
          onClick={() => window.location.reload()}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Clear
        </button>
      </div>

      <pre
  className="
    flex-1
    p-4
    text-sm
    font-mono
    overflow-auto
    whitespace-pre-wrap
    break-words
    text-foreground
    max-h-[220px]
  "
>
  {error ? error : output || "Run code to see output"}
</pre>

    </div>
  );
};

export default OutputPanel;

import React, { useState } from "react";
import Header from "../../components/Header";
import EditorPanel from "./components/EditorPanel";
import OutputPanel from "./components/OutputPanel";
import PerformanceMetrics from "./components/PerformanceMetrics";
import LanguageSelector from "./components/LanguageSelector";
import FileExplorer from "./components/FileExplorer";
import CollaborationPanel from "./components/CollaborationPanel";
import TerminalWindow from "./components/TerminalWindow";
import MemoryVisualization from "./components/MemoryVisualization";
import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";

const CodeSandbox = () => {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const [metrics, setMetrics] = useState({
    cpuUsage: 0,
    memoryUsage: 0,
    executionTime: 0,
    throughput: 0
  });

  const [memoryData, setMemoryData] = useState({
    heap: { used: 0, total: 512 },
    stack: { used: 0, total: 128 },
    cache: { used: 0, total: 256 },
    pageFaults: 0,
    cacheHits: 0
  });

  const handleRunCode = async () => {
    if (!code.trim()) {
      setError("No code to execute");
      return;
    }

    setIsRunning(true);
    setOutput("");
    setError("");

    try {
      const res = await fetch("http://localhost:5000/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language })
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error || "Execution failed");
      } else {
        const m = data.metrics || {};

        setOutput(
`${data.output || ""}

Execution completed successfully
Memory allocated: ${m.memoryUsage || 0} MB
Cache hits: ${m.cacheHits || 0}%
Page faults: ${m.pageFaults || 0}`
        );

        setMetrics({
          cpuUsage: m.cpuUsage || 0,
          memoryUsage: m.memoryUsage || 0,
          executionTime: m.executionTime || 0,
          throughput: m.throughput || 0
        });

        setMemoryData({
          heap: { used: m.memoryUsage || 0, total: 512 },
          stack: { used: 24, total: 128 },
          cache: { used: 89, total: 256 },
          pageFaults: m.pageFaults || 0,
          cacheHits: m.cacheHits || 0
        });
      }
    } catch {
      setError("Backend not reachable");
    }

    setIsRunning(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-6">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Icon name="Code2" size={28} />
              Code Sandbox
            </h1>
            <p className="text-muted-foreground">
              Real-time multi-language execution with performance metrics
            </p>
          </div>

          <Button onClick={handleRunCode} disabled={isRunning}>
            <Icon name="Play" size={16} />
            {isRunning ? "Running..." : "Run"}
          </Button>
        </div>

        {/* METRICS */}
        <PerformanceMetrics metrics={metrics} />

        {/* MAIN GRID */}
        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* LEFT */}
          <div className="col-span-2">
            <LanguageSelector language={language} setLanguage={setLanguage} />
            <FileExplorer />
          </div>

          {/* CENTER */}
          <div className="col-span-7 flex flex-col gap-6">
            {/* EDITOR */}
            <EditorPanel
              code={code}
              setCode={setCode}
              language={language}
              onRun={handleRunCode}
              isRunning={isRunning}
            />

            {/* OUTPUT */}
            <div className="relative z-10">
              <OutputPanel
                output={output}
                error={error}
                isRunning={isRunning}
              />
            </div>

            {/* ✅ TERMINAL – NOW PERFECTLY BELOW OUTPUT */}
            <div className="relative z-0 mt-6">
              <TerminalWindow />
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-span-3 space-y-4">
            <CollaborationPanel />
            <MemoryVisualization memoryData={memoryData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeSandbox;

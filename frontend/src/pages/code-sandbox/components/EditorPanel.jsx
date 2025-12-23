import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EditorPanel = ({ code, setCode, language, onRun, isRunning }) => {
  const [lineNumbers, setLineNumbers] = useState([]);

  useEffect(() => {
    const lines = code?.split('\n')?.length;
    setLineNumbers(Array.from({ length: lines }, (_, i) => i + 1));
  }, [code]);

  const handleCodeChange = (e) => {
    setCode(e?.target?.value);
  };

  return (
    <div className="flex flex-col h-full bg-card border border-border/20 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/20 bg-muted/30">
        <div className="flex items-center gap-3">
          <Icon name="Code2" size={18} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground font-headline">Editor</span>
          <span className="text-xs text-muted-foreground px-2 py-1 rounded bg-primary/10 border border-primary/20">
            {language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Copy"
            iconPosition="left"
            onClick={() => navigator.clipboard?.writeText(code)}
          >
            Copy
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Play"
            iconPosition="left"
            onClick={onRun}
            loading={isRunning}
            className="cta-button-primary"
          >
            Run Code
          </Button>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex flex-col bg-muted/20 px-3 py-4 border-r border-border/20 select-none">
          {lineNumbers?.map((num) => (
            <div
              key={num}
              className="text-xs text-muted-foreground font-mono leading-6 text-right"
            >
              {num}
            </div>
          ))}
        </div>

        <textarea
          value={code}
          onChange={handleCodeChange}
          className="flex-1 bg-transparent text-foreground font-mono text-sm p-4 resize-none focus:outline-none leading-6"
          spellCheck="false"
          placeholder="// Start coding here..."
        />
      </div>
    </div>
  );
};

export default EditorPanel;
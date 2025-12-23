import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TerminalWindow = ({ history }) => {
  const [command, setCommand] = useState('');

  const handleCommandSubmit = (e) => {
    e?.preventDefault();
    if (command?.trim()) {
      // Command execution logic would go here
      setCommand('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border border-border/20 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/20 bg-muted/30">
        <div className="flex items-center gap-3">
          <Icon name="Terminal" size={18} color="var(--color-success)" />
          <span className="text-sm font-medium text-foreground font-headline">Terminal</span>
          <span className="text-xs text-muted-foreground px-2 py-1 rounded bg-success/10 border border-success/20">
            bash
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" iconName="Trash2" />
          <Button variant="ghost" size="sm" iconName="Maximize2" />
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 font-mono text-sm">
        {history?.map((entry, index) => (
          <div key={index} className="mb-2">
            <div className="flex items-center gap-2 text-primary">
              <span>$</span>
              <span className="text-foreground">{entry?.command}</span>
            </div>
            {entry?.output && (
              <div className="text-muted-foreground mt-1 pl-4">{entry?.output}</div>
            )}
          </div>
        ))}
      </div>
      <form onSubmit={handleCommandSubmit} className="border-t border-border/20 p-3">
        <div className="flex items-center gap-2">
          <span className="text-primary font-mono text-sm">$</span>
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e?.target?.value)}
            placeholder="Enter command..."
            className="flex-1 bg-transparent text-foreground font-mono text-sm focus:outline-none"
          />
        </div>
      </form>
    </div>
  );
};

export default TerminalWindow;
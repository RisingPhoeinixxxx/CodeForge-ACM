import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileExplorer = ({ files, activeFile, onFileSelect, onFileCreate, onFileDelete }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="flex flex-col h-full bg-card border border-border/20 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/20 bg-muted/30">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:bg-muted/50 rounded transition-colors"
          >
            <Icon
              name={isExpanded ? 'ChevronDown' : 'ChevronRight'}
              size={16}
              color="var(--color-muted-foreground)"
            />
          </button>
          <Icon name="Folder" size={18} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground font-headline">Files</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="FilePlus"
          onClick={onFileCreate}
        />
      </div>
      {isExpanded && (
        <div className="flex-1 overflow-auto p-2">
          {files?.map((file) => (
            <div
              key={file?.id}
              className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group ${
                activeFile === file?.id
                  ? 'bg-primary/10 border border-primary/20' :'hover:bg-muted/50'
              }`}
              onClick={() => onFileSelect(file?.id)}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Icon
                  name={file?.type === 'folder' ? 'Folder' : 'FileCode'}
                  size={16}
                  color={activeFile === file?.id ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
                />
                <span className={`text-sm truncate ${
                  activeFile === file?.id ? 'text-primary font-medium' : 'text-foreground'
                }`}>
                  {file?.name}
                </span>
              </div>
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  onFileDelete(file?.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 rounded transition-all"
              >
                <Icon name="Trash2" size={14} color="var(--color-destructive)" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileExplorer;
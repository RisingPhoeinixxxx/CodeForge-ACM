import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CollaborationPanel = ({ activeUsers }) => {
  return (
    <div className="bg-card border border-border/20 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Users" size={18} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground font-headline">
            Active Collaborators
          </span>
          <span className="text-xs text-muted-foreground px-2 py-1 rounded bg-success/10 border border-success/20">
            {activeUsers?.length} online
          </span>
        </div>
        <Icon name="UserPlus" size={16} color="var(--color-muted-foreground)" className="cursor-pointer hover:text-primary transition-colors" />
      </div>
      <div className="space-y-2">
        {activeUsers?.map((user) => (
          <div
            key={user?.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors"
          >
            <div className="relative">
              <Image
                src={user?.avatar}
                alt={user?.avatarAlt}
                className="w-8 h-8 rounded-full border-2 border-primary/20"
              />
              <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card ${
                user?.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.role}</p>
            </div>
            <div className="flex items-center gap-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: user?.cursorColor }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollaborationPanel;
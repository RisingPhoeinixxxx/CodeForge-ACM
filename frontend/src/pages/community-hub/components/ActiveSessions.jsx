import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ActiveSessions = () => {
  const sessions = [
  {
    id: 1,
    title: "Real-time Algorithm Optimization Challenge",
    description: "Join us in optimizing sorting algorithms with ACM-Mem techniques. Currently working on quicksort improvements.",
    host: "Alex Chen",
    hostAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
    hostAvatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
    participants: [
    {
      id: 1,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
      avatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
      name: "Sarah Martinez"
    },
    {
      id: 2,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd15b436-1763300581767.png",
      avatarAlt: "Professional headshot of Asian man with glasses wearing black t-shirt",
      name: "David Kim"
    },
    {
      id: 3,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1276b92d5-1763301496010.png",
      avatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing gray sweater",
      name: "Emma Johnson"
    }],

    participantCount: 12,
    language: "Python",
    duration: "45 min",
    status: "active",
    tags: ["Algorithms", "Optimization", "Live Coding"]
  },
  {
    id: 2,
    title: "Memory Management Deep Dive",
    description: "Exploring advanced memory allocation strategies and cache optimization techniques for high-performance applications.",
    host: "Sarah Martinez",
    hostAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
    hostAvatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
    participants: [
    {
      id: 1,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
      avatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
      name: "Alex Chen"
    },
    {
      id: 2,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_153a01ff6-1763295628568.png",
      avatarAlt: "Professional headshot of African American man with short hair wearing blue shirt",
      name: "Michael Brown"
    }],

    participantCount: 8,
    language: "C++",
    duration: "1h 20min",
    status: "active",
    tags: ["Memory", "Performance", "ACM-Mem"]
  },
  {
    id: 3,
    title: "React Performance Optimization Workshop",
    description: "Learn advanced React optimization techniques including memoization, lazy loading, and virtual DOM optimization.",
    host: "Emma Johnson",
    hostAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1276b92d5-1763301496010.png",
    hostAvatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing gray sweater",
    participants: [
    {
      id: 1,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd15b436-1763300581767.png",
      avatarAlt: "Professional headshot of Asian man with glasses wearing black t-shirt",
      name: "David Kim"
    },
    {
      id: 2,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
      avatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
      name: "Sarah Martinez"
    },
    {
      id: 3,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
      avatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
      name: "Alex Chen"
    }],

    participantCount: 15,
    language: "JavaScript",
    duration: "30 min",
    status: "active",
    tags: ["React", "Frontend", "Optimization"]
  },
  {
    id: 4,
    title: "Database Query Optimization Session",
    description: "Optimizing complex SQL queries and implementing efficient indexing strategies for large-scale databases.",
    host: "David Kim",
    hostAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd15b436-1763300581767.png",
    hostAvatarAlt: "Professional headshot of Asian man with glasses wearing black t-shirt",
    participants: [
    {
      id: 1,
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_153a01ff6-1763295628568.png",
      avatarAlt: "Professional headshot of African American man with short hair wearing blue shirt",
      name: "Michael Brown"
    }],

    participantCount: 6,
    language: "SQL",
    duration: "55 min",
    status: "active",
    tags: ["Database", "SQL", "Performance"]
  }];


  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border glow-effect">
      <div className="p-6 border-b border-border/20">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground font-headline flex items-center gap-2">
            <Icon name="Radio" size={28} color="var(--color-primary)" />
            Live Collaboration Sessions
          </h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive pulse-animation"></div>
            <span className="text-sm text-muted-foreground font-body">
              {sessions?.length} Active Sessions
            </span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sessions?.map((session) =>
          <div
            key={session?.id}
            className="bg-muted/20 rounded-lg border border-border/10 hover:border-primary/40 transition-all duration-300 hover:glow-effect overflow-hidden">

              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground font-headline mb-2">
                      {session?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body line-clamp-2">
                      {session?.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-bold ml-3">
                    <div className="w-2 h-2 rounded-full bg-destructive pulse-animation"></div>
                    LIVE
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <Image
                  src={session?.hostAvatar}
                  alt={session?.hostAvatarAlt}
                  className="w-10 h-10 rounded-full border-2 border-primary/40" />

                  <div>
                    <p className="text-sm font-semibold text-foreground font-body">
                      {session?.host}
                    </p>
                    <p className="text-xs text-muted-foreground">Session Host</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Icon name="Users" size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground font-body">
                      {session?.participantCount} participants
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground font-body">
                      {session?.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Code2" size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground font-body">
                      {session?.language}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex -space-x-2">
                    {session?.participants?.map((participant) =>
                  <Image
                    key={participant?.id}
                    src={participant?.avatar}
                    alt={participant?.avatarAlt}
                    className="w-8 h-8 rounded-full border-2 border-card" />

                  )}
                  </div>
                  {session?.participantCount > session?.participants?.length &&
                <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-card flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">
                        +{session?.participantCount - session?.participants?.length}
                      </span>
                    </div>
                }
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {session?.tags?.map((tag, index) =>
                <span
                  key={index}
                  className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/20">

                      {tag}
                    </span>
                )}
                </div>

                <div className="flex gap-2">
                  <Button variant="default" fullWidth iconName="Video" iconPosition="left">
                    Join Session
                  </Button>
                  <Button variant="outline" size="default" iconName="Eye">
                    Watch
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default ActiveSessions;
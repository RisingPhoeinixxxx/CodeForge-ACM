import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityForums = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
  { id: 'all', label: 'All Topics', icon: 'MessageSquare', count: 1247 },
  { id: 'optimization', label: 'Optimization', icon: 'Zap', count: 456 },
  { id: 'algorithms', label: 'Algorithms', icon: 'GitBranch', count: 389 },
  { id: 'memory', label: 'Memory Management', icon: 'Database', count: 312 },
  { id: 'help', label: 'Help & Support', icon: 'HelpCircle', count: 234 }];


  const forumThreads = [
  {
    id: 1,
    title: "Best practices for implementing ACM-Mem in production environments?",
    content: "I\'m working on integrating ACM-Mem into our production system. Has anyone successfully deployed this in a high-traffic environment? Looking for insights on potential pitfalls and optimization strategies.",
    author: "Alex Chen",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
    authorAvatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
    authorBadge: "Elite Optimizer",
    category: "memory",
    replies: 47,
    views: 1234,
    likes: 89,
    lastActivity: "5 minutes ago",
    isHot: true,
    tags: ["ACM-Mem", "Production", "Best Practices"]
  },
  {
    id: 2,
    title: "Comparing quicksort vs mergesort performance with different memory constraints",
    content: "I've been benchmarking various sorting algorithms under different memory constraints. The results are fascinating! Sharing my findings and would love to hear your experiences.",
    author: "Sarah Martinez",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
    authorAvatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
    authorBadge: "Performance Master",
    category: "algorithms",
    replies: 32,
    views: 876,
    likes: 67,
    lastActivity: "15 minutes ago",
    isHot: true,
    tags: ["Sorting", "Benchmarking", "Performance"]
  },
  {
    id: 3,
    title: "How to optimize React component rendering with large datasets?",
    content: "Working with a dashboard that displays 10K+ data points. Looking for strategies to optimize rendering performance without sacrificing user experience.",
    author: "David Kim",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd15b436-1763300581767.png",
    authorAvatarAlt: "Professional headshot of Asian man with glasses wearing black t-shirt",
    authorBadge: "Code Ninja",
    category: "optimization",
    replies: 28,
    views: 654,
    likes: 45,
    lastActivity: "1 hour ago",
    isHot: false,
    tags: ["React", "Rendering", "Optimization"]
  },
  {
    id: 4,
    title: "Cache invalidation strategies for distributed systems",
    content: "Implementing a distributed cache system and struggling with invalidation strategies. What approaches have worked well for you in production?",
    author: "Emma Johnson",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1276b92d5-1763301496010.png",
    authorAvatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing gray sweater",
    authorBadge: "Algorithm Expert",
    category: "memory",
    replies: 41,
    views: 923,
    likes: 72,
    lastActivity: "2 hours ago",
    isHot: true,
    tags: ["Cache", "Distributed Systems", "Architecture"]
  },
  {
    id: 5,
    title: "Getting started with memory profiling - tools and techniques",
    content: "New to memory profiling and looking for recommendations on tools and best practices. What\'s your go-to profiling setup?",
    author: "Michael Brown",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_153a01ff6-1763295628568.png",
    authorAvatarAlt: "Professional headshot of African American man with short hair wearing blue shirt",
    authorBadge: "Memory Wizard",
    category: "help",
    replies: 19,
    views: 432,
    likes: 34,
    lastActivity: "3 hours ago",
    isHot: false,
    tags: ["Profiling", "Tools", "Beginner"]
  },
  {
    id: 6,
    title: "Parallel processing patterns for CPU-intensive tasks",
    content: "Exploring different parallel processing patterns for our data processing pipeline. Share your experiences with thread pools, work stealing, and other patterns.",
    author: "Alex Chen",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
    authorAvatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
    authorBadge: "Elite Optimizer",
    category: "optimization",
    replies: 36,
    views: 789,
    likes: 58,
    lastActivity: "4 hours ago",
    isHot: false,
    tags: ["Parallel Processing", "Performance", "Patterns"]
  }];


  const filteredThreads = selectedCategory === 'all' ?
  forumThreads :
  forumThreads?.filter((thread) => thread?.category === selectedCategory);

  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border glow-effect">
      <div className="p-6 border-b border-border/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground font-headline flex items-center gap-2">
              <Icon name="MessageCircle" size={28} color="var(--color-primary)" />
              Community Forums
            </h2>
            <p className="text-sm text-muted-foreground mt-2 font-body">
              Connect, discuss, and learn from fellow developers
            </p>
          </div>
          <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
            New Thread
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories?.map((category) =>
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
            selectedCategory === category?.id ?
            'bg-primary/10 text-primary border border-primary/40 glow-effect' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-border/10'}`
            }>

              <Icon name={category?.icon} size={16} />
              <span>{category?.label}</span>
              <span className="px-2 py-0.5 rounded-full bg-muted text-xs">
                {category?.count}
              </span>
            </button>
          )}
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {filteredThreads?.map((thread) =>
          <div
            key={thread?.id}
            className="bg-muted/20 rounded-lg border border-border/10 hover:border-primary/40 transition-all duration-300 hover:glow-effect p-5">

              <div className="flex items-start gap-4">
                <Image
                src={thread?.authorAvatar}
                alt={thread?.authorAvatarAlt}
                className="w-12 h-12 rounded-full border-2 border-primary/40" />

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-foreground font-headline hover:text-primary cursor-pointer">
                          {thread?.title}
                        </h3>
                        {thread?.isHot &&
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-bold">
                            <Icon name="Flame" size={12} />
                            HOT
                          </div>
                      }
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <span className="font-semibold text-foreground">{thread?.author}</span>
                        <span>•</span>
                        <span className="text-primary text-xs">{thread?.authorBadge}</span>
                        <span>•</span>
                        <span>{thread?.lastActivity}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground font-body mb-3 line-clamp-2">
                    {thread?.content}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {thread?.tags?.map((tag, index) =>
                  <span
                    key={index}
                    className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/20">

                        {tag}
                      </span>
                  )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Icon name="MessageSquare" size={16} />
                        <span>{thread?.replies} replies</span>
                      </button>
                      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Icon name="Eye" size={16} />
                        <span>{thread?.views} views</span>
                      </button>
                      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Icon name="ThumbsUp" size={16} />
                        <span>{thread?.likes} likes</span>
                      </button>
                    </div>
                    <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                      View Thread
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default CommunityForums;
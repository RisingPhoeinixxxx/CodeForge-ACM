import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunityChallenges = () => {
  const challenges = [
    {
      id: 1,
      title: "Memory Optimization Sprint",
      description: "Optimize a memory-intensive application to reduce RAM usage by at least 40% while maintaining performance",
      difficulty: "Advanced",
      difficultyColor: "var(--color-destructive)",
      participants: 2847,
      submissions: 1234,
      prize: "5000 Points",
      deadline: "3 days left",
      tags: ["Memory", "Optimization", "ACM-Mem"],
      status: "active",
      icon: "Zap"
    },
    {
      id: 2,
      title: "Algorithm Speed Challenge",
      description: "Implement the fastest sorting algorithm for large datasets (1M+ elements) with minimal memory footprint",
      difficulty: "Expert",
      difficultyColor: "var(--color-accent)",
      participants: 3456,
      submissions: 1876,
      prize: "10000 Points",
      deadline: "5 days left",
      tags: ["Algorithms", "Performance", "Sorting"],
      status: "active",
      icon: "Rocket"
    },
    {
      id: 3,
      title: "Cache Optimization Quest",
      description: "Design a cache management system that achieves 95%+ hit rate for real-world access patterns",
      difficulty: "Intermediate",
      difficultyColor: "var(--color-warning)",
      participants: 1923,
      submissions: 876,
      prize: "3000 Points",
      deadline: "1 week left",
      tags: ["Cache", "Memory", "Performance"],
      status: "active",
      icon: "Database"
    },
    {
      id: 4,
      title: "Parallel Processing Marathon",
      description: "Optimize a sequential algorithm using parallel processing techniques to achieve 8x speedup",
      difficulty: "Advanced",
      difficultyColor: "var(--color-destructive)",
      participants: 2134,
      submissions: 945,
      prize: "7500 Points",
      deadline: "2 weeks left",
      tags: ["Parallel", "Optimization", "Performance"],
      status: "active",
      icon: "Cpu"
    },
    {
      id: 5,
      title: "Real-time Data Processing",
      description: "Build a system that processes 100K events/second with sub-millisecond latency",
      difficulty: "Expert",
      difficultyColor: "var(--color-accent)",
      participants: 1567,
      submissions: 623,
      prize: "12000 Points",
      deadline: "10 days left",
      tags: ["Real-time", "Performance", "Streaming"],
      status: "active",
      icon: "Activity"
    },
    {
      id: 6,
      title: "Code Golf: Minimal Memory",
      description: "Solve the problem using the least amount of memory possible while maintaining correctness",
      difficulty: "Intermediate",
      difficultyColor: "var(--color-warning)",
      participants: 2789,
      submissions: 1456,
      prize: "4000 Points",
      deadline: "4 days left",
      tags: ["Code Golf", "Memory", "Optimization"],
      status: "active",
      icon: "Target"
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border glow-effect">
      <div className="p-6 border-b border-border/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground font-headline flex items-center gap-2">
              <Icon name="Trophy" size={28} color="var(--color-primary)" />
              Active Community Challenges
            </h2>
            <p className="text-sm text-muted-foreground mt-2 font-body">
              Compete with developers worldwide and earn recognition
            </p>
          </div>
          <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
            Create Challenge
          </Button>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {challenges?.map((challenge) => (
            <div
              key={challenge?.id}
              className="bg-muted/20 rounded-lg border border-border/10 hover:border-primary/40 transition-all duration-300 hover:glow-effect overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${challenge?.difficultyColor}20` }}
                  >
                    <Icon name={challenge?.icon} size={24} color={challenge?.difficultyColor} />
                  </div>
                  <div
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: `${challenge?.difficultyColor}20`,
                      color: challenge?.difficultyColor
                    }}
                  >
                    {challenge?.difficulty}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-foreground font-headline mb-2">
                  {challenge?.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-3">
                  {challenge?.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {challenge?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Icon name="Users" size={16} />
                      <span>{challenge?.participants?.toLocaleString()} participants</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Icon name="FileCode" size={16} />
                      <span>{challenge?.submissions?.toLocaleString()} submissions</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-warning font-bold">
                      <Icon name="Award" size={16} />
                      <span>{challenge?.prize}</span>
                    </div>
                    <div className="flex items-center gap-2 text-destructive font-bold">
                      <Icon name="Clock" size={16} />
                      <span>{challenge?.deadline}</span>
                    </div>
                  </div>
                </div>

                <Button variant="default" fullWidth iconName="Play" iconPosition="left">
                  Start Challenge
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityChallenges;
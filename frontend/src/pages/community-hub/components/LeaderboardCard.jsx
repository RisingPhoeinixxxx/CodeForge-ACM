import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LeaderboardCard = () => {
  const [activeTab, setActiveTab] = useState('weekly');

  const leaderboardData = {
    weekly: [
    {
      id: 1,
      rank: 1,
      name: "Alex Chen",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
      avatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
      score: 9847,
      optimizations: 234,
      badge: "Elite Optimizer",
      trend: "up"
    },
    {
      id: 2,
      rank: 2,
      name: "Sarah Martinez",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
      avatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
      score: 9523,
      optimizations: 198,
      badge: "Performance Master",
      trend: "up"
    },
    {
      id: 3,
      rank: 3,
      name: "David Kim",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd15b436-1763300581767.png",
      avatarAlt: "Professional headshot of Asian man with glasses wearing black t-shirt",
      score: 9201,
      optimizations: 187,
      badge: "Code Ninja",
      trend: "same"
    },
    {
      id: 4,
      rank: 4,
      name: "Emma Johnson",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1276b92d5-1763301496010.png",
      avatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing gray sweater",
      score: 8956,
      optimizations: 176,
      badge: "Algorithm Expert",
      trend: "up"
    },
    {
      id: 5,
      rank: 5,
      name: "Michael Brown",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_153a01ff6-1763295628568.png",
      avatarAlt: "Professional headshot of African American man with short hair wearing blue shirt",
      score: 8734,
      optimizations: 165,
      badge: "Memory Wizard",
      trend: "down"
    }],

    monthly: [
    {
      id: 1,
      rank: 1,
      name: "Sarah Martinez",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
      avatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
      score: 38947,
      optimizations: 892,
      badge: "Performance Master",
      trend: "up"
    },
    {
      id: 2,
      rank: 2,
      name: "Alex Chen",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
      avatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
      score: 37523,
      optimizations: 834,
      badge: "Elite Optimizer",
      trend: "same"
    },
    {
      id: 3,
      rank: 3,
      name: "Emma Johnson",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1276b92d5-1763301496010.png",
      avatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing gray sweater",
      score: 36201,
      optimizations: 798,
      badge: "Algorithm Expert",
      trend: "up"
    }],

    allTime: [
    {
      id: 1,
      rank: 1,
      name: "Alex Chen",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
      avatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
      score: 284756,
      optimizations: 6234,
      badge: "Elite Optimizer",
      trend: "up"
    },
    {
      id: 2,
      rank: 2,
      name: "Sarah Martinez",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
      avatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
      score: 267891,
      optimizations: 5892,
      badge: "Performance Master",
      trend: "same"
    }]

  };

  const tabs = [
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'allTime', label: 'All Time' }];


  const getRankIcon = (rank) => {
    if (rank === 1) return { icon: 'Trophy', color: 'var(--color-warning)' };
    if (rank === 2) return { icon: 'Award', color: 'var(--color-muted-foreground)' };
    if (rank === 3) return { icon: 'Medal', color: '#CD7F32' };
    return { icon: 'Star', color: 'var(--color-primary)' };
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return { icon: 'TrendingUp', color: 'var(--color-success)' };
    if (trend === 'down') return { icon: 'TrendingDown', color: 'var(--color-destructive)' };
    return { icon: 'Minus', color: 'var(--color-muted-foreground)' };
  };

  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border glow-effect">
      <div className="p-6 border-b border-border/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground font-headline flex items-center gap-2">
            <Icon name="Trophy" size={28} color="var(--color-primary)" />
            Performance Leaderboard
          </h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-success pulse-animation"></div>
            <span>Live Rankings</span>
          </div>
        </div>

        <div className="flex gap-2">
          {tabs?.map((tab) =>
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            activeTab === tab?.id ?
            'bg-primary/10 text-primary border border-primary/40 glow-effect' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`
            }>

              {tab?.label}
            </button>
          )}
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {leaderboardData?.[activeTab]?.map((user) => {
            const rankIcon = getRankIcon(user?.rank);
            const trendIcon = getTrendIcon(user?.trend);

            return (
              <div
                key={user?.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 border border-border/10 hover:border-primary/40 transition-all duration-300 hover:glow-effect">

                <div className="flex items-center gap-3 flex-1">
                  <div className="flex items-center justify-center w-8">
                    <Icon name={rankIcon?.icon} size={24} color={rankIcon?.color} />
                  </div>
                  <div className="relative">
                    <Image
                      src={user?.avatar}
                      alt={user?.avatarAlt}
                      className="w-12 h-12 rounded-full border-2 border-primary/40" />

                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-success border-2 border-card"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-foreground font-body">
                        {user?.name}
                      </h3>
                      <Icon name={trendIcon?.icon} size={14} color={trendIcon?.color} />
                    </div>
                    <p className="text-xs text-muted-foreground">{user?.badge}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary font-headline">
                      {user?.score?.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Score</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-success font-headline">
                      {user?.optimizations}
                    </p>
                    <p className="text-xs text-muted-foreground">Optimizations</p>
                  </div>
                </div>
              </div>);

          })}
        </div>
      </div>
    </div>);

};

export default LeaderboardCard;
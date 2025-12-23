import React from 'react';
import Header from '../../components/Header';
import CommunityStats from './components/CommunityStats';
import LeaderboardCard from './components/LeaderboardCard';
import CodeGallery from './components/CodeGallery';
import ActiveSessions from './components/ActiveSessions';
import CommunityTestimonials from './components/CommunityTestimonials';
import CommunityChallenges from './components/CommunityChallenges';
import CommunityForums from './components/CommunityForums';

const CommunityHub = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="main-content">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center glow-effect-strong">
                <span className="text-2xl">🌐</span>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground font-headline">
                  Community Hub
                </h1>
                <p className="text-muted-foreground font-body mt-1">
                  Connect, collaborate, and learn with developers worldwide
                </p>
              </div>
            </div>
          </div>

          <CommunityStats />

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-8">
              <ActiveSessions />
              <CodeGallery />
              <CommunityForums />
            </div>
            
            <div className="space-y-8">
              <LeaderboardCard />
              <CommunityChallenges />
            </div>
          </div>

          <CommunityTestimonials />
        </div>
      </main>
    </div>
  );
};

export default CommunityHub;
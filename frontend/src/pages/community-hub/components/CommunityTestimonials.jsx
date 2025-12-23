import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CommunityTestimonials = () => {
  const testimonials = [
  {
    id: 1,
    name: "Dr. Emily Rodriguez",
    role: "Senior Research Scientist, MIT",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b7d45d8f-1763295458178.png",
    avatarAlt: "Professional headshot of Hispanic woman with short brown hair wearing white lab coat",
    content: "CodeForge ACM has revolutionized how we approach memory optimization in our research. The real-time performance analytics and ACM-Mem implementation have reduced our algorithm execution time by 847%. The collaborative features enable our global research team to work seamlessly across time zones.",
    achievement: "847% Performance Improvement",
    institution: "Massachusetts Institute of Technology",
    rating: 5,
    date: "November 2025"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Lead Performance Engineer, TechCorp",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f07c5c46-1763295267585.png",
    avatarAlt: "Professional headshot of Asian man with short black hair wearing dark blue suit",
    content: "The platform's memory analytics hub provided insights we never had before. We identified critical bottlenecks in our production systems and optimized them using techniques learned from the community. Our application response time improved by 623% and memory usage decreased by 45%.",
    achievement: "623% Speed Increase",
    institution: "TechCorp Industries",
    rating: 5,
    date: "October 2025"
  },
  {
    id: 3,
    name: "Prof. Sarah Williams",
    role: "Computer Science Department Head, Stanford",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c5eb1cd7-1763297386088.png",
    avatarAlt: "Professional headshot of Caucasian woman with long blonde hair wearing gray blazer",
    content: "As an educator, I've found CodeForge ACM to be an invaluable teaching tool. Students can visualize complex memory management concepts in real-time, making abstract theories tangible. The community challenges have increased student engagement by 340% compared to traditional methods.",
    achievement: "340% Student Engagement",
    institution: "Stanford University",
    rating: 5,
    date: "September 2025"
  },
  {
    id: 4,
    name: "James Patterson",
    role: "Full Stack Developer, StartupHub",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c912ceeb-1763292706092.png",
    avatarAlt: "Professional headshot of African American man with short hair wearing casual black shirt",
    content: "The code sandbox environment with 23 language support has become my go-to development tool. The performance observatory helped me optimize our API endpoints, reducing server costs by 65% while improving throughput by 456%. The community's shared optimizations are pure gold.",
    achievement: "456% Throughput Boost",
    institution: "StartupHub Technologies",
    rating: 5,
    date: "November 2025"
  }];


  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border glow-effect">
      <div className="p-6 border-b border-border/20">
        <h2 className="text-2xl font-bold text-foreground font-headline flex items-center gap-2">
          <Icon name="MessageSquare" size={28} color="var(--color-primary)" />
          Success Stories & Testimonials
        </h2>
        <p className="text-sm text-muted-foreground mt-2 font-body">
          Real developers, real results, real performance improvements
        </p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="bg-muted/20 rounded-lg border border-border/10 hover:border-primary/40 transition-all duration-300 hover:glow-effect p-6">

              <div className="flex items-start gap-4 mb-4">
                <Image
                src={testimonial?.avatar}
                alt={testimonial?.avatarAlt}
                className="w-16 h-16 rounded-full border-2 border-primary/40" />

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground font-headline">
                    {testimonial?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body">
                    {testimonial?.role}
                  </p>
                  <p className="text-xs text-primary font-body mt-1">
                    {testimonial?.institution}
                  </p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial?.rating)]?.map((_, index) =>
                <Icon
                  key={index}
                  name="Star"
                  size={16}
                  color="var(--color-warning)" />

                )}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success/10 border border-success/40 inline-flex">
                  <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                  <span className="text-sm font-bold text-success font-headline">
                    {testimonial?.achievement}
                  </span>
                </div>
              </div>

              <p className="text-sm text-foreground font-body leading-relaxed mb-4">
                "{testimonial?.content}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-border/10">
                <span className="text-xs text-muted-foreground font-body">
                  {testimonial?.date}
                </span>
                <div className="flex items-center gap-2">
                  <button className="text-muted-foreground hover:text-primary transition-colors">
                    <Icon name="ThumbsUp" size={16} />
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors">
                    <Icon name="Share2" size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default CommunityTestimonials;
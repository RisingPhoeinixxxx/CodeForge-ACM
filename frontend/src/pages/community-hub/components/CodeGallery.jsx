import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CodeGallery = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const languages = [
  { id: 'all', label: 'All Languages', icon: 'Code2' },
  { id: 'python', label: 'Python', icon: 'FileCode' },
  { id: 'javascript', label: 'JavaScript', icon: 'FileJson' },
  { id: 'cpp', label: 'C++', icon: 'FileCode2' },
  { id: 'java', label: 'Java', icon: 'Coffee' }];


  const categories = [
  { id: 'all', label: 'All Categories' },
  { id: 'optimization', label: 'Optimization' },
  { id: 'algorithms', label: 'Algorithms' },
  { id: 'memory', label: 'Memory Management' },
  { id: 'performance', label: 'Performance' }];


  const codeSnippets = [
  {
    id: 1,
    title: "Fast Fibonacci with Memoization",
    description: "Optimized Fibonacci calculation using dynamic programming and ACM-Mem caching for 10x performance improvement",
    language: "python",
    category: "optimization",
    author: "Alex Chen",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
    authorAvatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
    likes: 1247,
    views: 8934,
    saves: 456,
    performance: "+987%",
    code: `def fibonacci_optimized(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fibonacci_optimized(n-1, memo) + fibonacci_optimized(n-2, memo)\n    return memo[n]`,
    tags: ["Dynamic Programming", "Memoization", "ACM-Mem"],
    timestamp: "2 hours ago"
  },
  {
    id: 2,
    title: "Binary Search Tree Optimization",
    description: "Self-balancing BST implementation with O(log n) guaranteed performance using AVL tree principles",
    language: "cpp",
    category: "algorithms",
    author: "Sarah Martinez",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1de57631c-1763294258585.png",
    authorAvatarAlt: "Professional headshot of Hispanic woman with long brown hair wearing white blouse",
    likes: 2134,
    views: 12456,
    saves: 789,
    performance: "+654%",
    code: `class AVLNode {\npublic:\n    int key, height;\n    AVLNode *left, *right;\n    AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}\n};`,
    tags: ["Data Structures", "AVL Tree", "Balancing"],
    timestamp: "5 hours ago"
  },
  {
    id: 3,
    title: "Memory Pool Allocator",
    description: "Custom memory allocator reducing allocation overhead by 75% using pre-allocated memory pools",
    language: "cpp",
    category: "memory",
    author: "David Kim",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd15b436-1763300581767.png",
    authorAvatarAlt: "Professional headshot of Asian man with glasses wearing black t-shirt",
    likes: 1876,
    views: 9823,
    saves: 634,
    performance: "+432%",
    code: `template<typename T>\nclass MemoryPool {\nprivate:\n    std::vector<T*> pool;\n    size_t blockSize;\npublic:\n    T* allocate() { /* implementation */ }\n};`,
    tags: ["Memory Management", "Allocation", "Performance"],
    timestamp: "1 day ago"
  },
  {
    id: 4,
    title: "Async Promise Optimization",
    description: "Promise batching and parallel execution pattern reducing API call latency by 60%",
    language: "javascript",
    category: "performance",
    author: "Emma Johnson",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1276b92d5-1763301496010.png",
    authorAvatarAlt: "Professional headshot of Caucasian woman with blonde hair wearing gray sweater",
    likes: 1543,
    views: 7654,
    saves: 421,
    performance: "+345%",
    code: `async function batchPromises(promises, batchSize = 5) {\n    const results = [];\n    for (let i = 0; i < promises.length; i += batchSize) {\n        const batch = promises.slice(i, i + batchSize);\n        results.push(...await Promise.all(batch));\n    }\n    return results;\n}`,
    tags: ["Async", "Promises", "Batching"],
    timestamp: "2 days ago"
  },
  {
    id: 5,
    title: "Cache-Friendly Matrix Multiplication",
    description: "Blocked matrix multiplication algorithm optimized for CPU cache with 8x speedup",
    language: "java",
    category: "optimization",
    author: "Michael Brown",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_153a01ff6-1763295628568.png",
    authorAvatarAlt: "Professional headshot of African American man with short hair wearing blue shirt",
    likes: 1923,
    views: 10234,
    saves: 567,
    performance: "+756%",
    code: `public static void blockedMatrixMultiply(int[][] A, int[][] B, int[][] C, int blockSize) {\n    int n = A.length;\n    for (int i = 0; i < n; i += blockSize) {\n        for (int j = 0; j < n; j += blockSize) {\n            for (int k = 0; k < n; k += blockSize) {\n                // Block multiplication\n            }\n        }\n    }\n}`,
    tags: ["Cache Optimization", "Matrix", "Performance"],
    timestamp: "3 days ago"
  },
  {
    id: 6,
    title: "Lazy Loading Image Component",
    description: "React component with intersection observer for optimal image loading and memory usage",
    language: "javascript",
    category: "performance",
    author: "Alex Chen",
    authorAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e55653a7-1763293949617.png",
    authorAvatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue shirt",
    likes: 2456,
    views: 15678,
    saves: 892,
    performance: "+523%",
    code: `const LazyImage = ({ src, alt }) => {\n    const [isLoaded, setIsLoaded] = useState(false);\n    const imgRef = useRef();\n    \n    useEffect(() => {\n        const observer = new IntersectionObserver(entries => {\n            if (entries[0].isIntersecting) {\n                setIsLoaded(true);\n            }\n        });\n        observer.observe(imgRef.current);\n    }, []);\n}`,
    tags: ["React", "Lazy Loading", "Optimization"],
    timestamp: "4 days ago"
  }];


  const filteredSnippets = codeSnippets?.filter((snippet) => {
    const languageMatch = selectedLanguage === 'all' || snippet?.language === selectedLanguage;
    const categoryMatch = selectedCategory === 'all' || snippet?.category === selectedCategory;
    return languageMatch && categoryMatch;
  });

  return (
    <div className="bg-card rounded-lg border border-border/20 neon-border glow-effect">
      <div className="p-6 border-b border-border/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground font-headline flex items-center gap-2">
            <Icon name="Library" size={28} color="var(--color-primary)" />
            Global Code Library
          </h2>
          <Button variant="default" size="sm" iconName="Upload" iconPosition="left">
            Share Code
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2 font-body">Filter by Language</p>
            <div className="flex flex-wrap gap-2">
              {languages?.map((lang) =>
              <button
                key={lang?.id}
                onClick={() => setSelectedLanguage(lang?.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                selectedLanguage === lang?.id ?
                'bg-primary/10 text-primary border border-primary/40 glow-effect' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-border/10'}`
                }>

                  <Icon name={lang?.icon} size={16} />
                  {lang?.label}
                </button>
              )}
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2 font-body">Filter by Category</p>
            <div className="flex flex-wrap gap-2">
              {categories?.map((cat) =>
              <button
                key={cat?.id}
                onClick={() => setSelectedCategory(cat?.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat?.id ?
                'bg-success/10 text-success border border-success/40 glow-effect' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-border/10'}`
                }>

                  {cat?.label}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSnippets?.map((snippet) =>
          <div
            key={snippet?.id}
            className="bg-muted/20 rounded-lg border border-border/10 hover:border-primary/40 transition-all duration-300 hover:glow-effect overflow-hidden">

              <div className="p-4 border-b border-border/10">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground font-headline mb-1">
                      {snippet?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body line-clamp-2">
                      {snippet?.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-bold">
                    <Icon name="TrendingUp" size={12} />
                    {snippet?.performance}
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <Image
                    src={snippet?.authorAvatar}
                    alt={snippet?.authorAvatarAlt}
                    className="w-6 h-6 rounded-full border border-primary/40" />

                    <span className="text-sm text-foreground font-body">{snippet?.author}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{snippet?.timestamp}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {snippet?.tags?.map((tag, index) =>
                <span
                  key={index}
                  className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/20">

                      {tag}
                    </span>
                )}
                </div>
              </div>

              <div className="p-4 bg-background/50">
                <pre className="text-xs text-foreground font-mono overflow-x-auto">
                  <code>{snippet?.code}</code>
                </pre>
              </div>

              <div className="p-4 border-t border-border/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Icon name="Heart" size={16} />
                    <span>{snippet?.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Icon name="Eye" size={16} />
                    <span>{snippet?.views}</span>
                  </button>
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Icon name="Bookmark" size={16} />
                    <span>{snippet?.saves}</span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" iconName="Copy">
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" iconName="Play">
                    Run
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default CodeGallery;
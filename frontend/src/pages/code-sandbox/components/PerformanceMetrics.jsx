import React from "react";
import Icon from "../../../components/AppIcon";

const PerformanceMetrics = ({ metrics = {} }) => {
  const {
    cpuUsage = 0,
    memoryUsage = 0,
    executionTime = 0,
    throughput = 0
  } = metrics;

  const items = [
    { label: "CPU Usage", value: `${cpuUsage}%`, icon: "Activity" },
    { label: "Memory", value: `${memoryUsage} MB`, icon: "HardDrive" },
    { label: "Execution", value: `${executionTime} ms`, icon: "Clock" },
    { label: "Throughput", value: `${throughput} ops/s`, icon: "TrendingUp" }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item, i) => (
        <div key={i} className="bg-card border border-border/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-semibold">{item.value}</p>
            <Icon name={item.icon} size={22} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default PerformanceMetrics;

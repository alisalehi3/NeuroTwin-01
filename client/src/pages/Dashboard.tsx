import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Activity, Brain, Heart, Zap } from "lucide-react";

// Mock data for real-time dashboard
const generateMockPhysioData = () => {
  const data = [];
  for (let i = 0; i < 30; i++) {
    data.push({
      time: i,
      hr: 70 + Math.sin(i * 0.2) * 15 + Math.random() * 5,
      hrv: 50 + Math.cos(i * 0.15) * 20 + Math.random() * 3,
    });
  }
  return data;
};

const generateMockCognitiveData = () => {
  const data = [];
  for (let i = 0; i < 30; i++) {
    data.push({
      time: i,
      cognitiveLoad: 30 + Math.sin(i * 0.1) * 25 + Math.random() * 10,
      engagement: 60 + Math.cos(i * 0.12) * 20 + Math.random() * 8,
    });
  }
  return data;
};

const emotionRadarData = [
  { subject: "Joy", value: 65 },
  { subject: "Sadness", value: 20 },
  { subject: "Anger", value: 15 },
  { subject: "Neutral", value: 75 },
  { subject: "Surprise", value: 40 },
  { subject: "Fear", value: 10 },
];

const intentProbabilities = [
  { label: "Trust", value: 0.72 },
  { label: "Focus", value: 0.68 },
  { label: "Comfort", value: 0.55 },
];

export default function Dashboard() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [physioData, setPhysioData] = useState(generateMockPhysioData());
  const [cognitiveData, setCognitiveData] = useState(generateMockCognitiveData());
  const [latency, setLatency] = useState(750);

  // Simulate real-time data updates
  useEffect(() => {
    if (!isSessionActive) return;

    const interval = setInterval(() => {
      setPhysioData((prev) => {
        const newData = [...prev.slice(1)];
        const lastTime = prev[prev.length - 1].time;
        newData.push({
          time: lastTime + 1,
          hr: 70 + Math.sin(lastTime * 0.2) * 15 + Math.random() * 5,
          hrv: 50 + Math.cos(lastTime * 0.15) * 20 + Math.random() * 3,
        });
        return newData;
      });

      setCognitiveData((prev) => {
        const newData = [...prev.slice(1)];
        const lastTime = prev[prev.length - 1].time;
        newData.push({
          time: lastTime + 1,
          cognitiveLoad: 30 + Math.sin(lastTime * 0.1) * 25 + Math.random() * 10,
          engagement: 60 + Math.cos(lastTime * 0.12) * 20 + Math.random() * 8,
        });
        return newData;
      });

      setLatency(Math.max(600, Math.min(900, 750 + (Math.random() - 0.5) * 100)));
    }, 1000);

    return () => clearInterval(interval);
  }, [isSessionActive]);

  const currentHR = physioData[physioData.length - 1]?.hr.toFixed(0) || 0;
  const currentHRV = physioData[physioData.length - 1]?.hrv.toFixed(0) || 0;
  const currentCogLoad = cognitiveData[cognitiveData.length - 1]?.cognitiveLoad.toFixed(0) || 0;
  const currentEngagement = cognitiveData[cognitiveData.length - 1]?.engagement.toFixed(0) || 0;

  const latencyColor = latency < 800 ? "text-green-500" : latency < 900 ? "text-yellow-500" : "text-red-500";

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Real-time Dashboard</h1>
          <p className="text-muted-foreground mt-1">Monitor cognitive, emotional, and physiological states</p>
        </div>
        <Button
          onClick={() => setIsSessionActive(!isSessionActive)}
          variant={isSessionActive ? "destructive" : "default"}
          size="lg"
        >
          {isSessionActive ? "End Session" : "Start Session"}
        </Button>
      </div>

      {/* Status Bar */}
      {isSessionActive && (
        <Card className="bg-card border-border">
          <CardContent className="pt-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground">Session Active</span>
              </div>
            </div>
            <div className={`text-sm font-mono ${latencyColor}`}>
              Latency: {latency.toFixed(0)}ms
            </div>
          </CardContent>
        </Card>
      )}

      {/* Video Feed Placeholder */}
      {isSessionActive && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg">Video Feed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-8 h-8 text-primary" />
                </div>
                <p className="text-muted-foreground">Camera Feed (Simulated)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tri-Panel Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Physiological Panel */}
        <Card className="bg-card border-border lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              Physiological
            </CardTitle>
            <CardDescription>Heart Rate & HRV</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Heart Rate */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">Heart Rate</span>
                <span className="text-2xl font-bold text-foreground">{currentHR}</span>
              </div>
              <div className="h-20">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={physioData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 10%)" />
                    <XAxis dataKey="time" hide />
                    <YAxis hide domain={[50, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.21 0.006 285.885)",
                        border: "1px solid oklch(1 0 0 / 10%)",
                        borderRadius: "0.5rem",
                      }}
                      formatter={(value: any) => (typeof value === 'number' ? value.toFixed(0) : value)}
                    />
                    <Line type="monotone" dataKey="hr" stroke="#ef4444" dot={false} strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground mt-2">BPM</p>
            </div>

            {/* HRV */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">HRV</span>
                <span className="text-2xl font-bold text-foreground">{currentHRV}</span>
              </div>
              <div className="h-20">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={physioData}>
                    <defs>
                      <linearGradient id="colorHRV" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 10%)" />
                    <XAxis dataKey="time" hide />
                    <YAxis hide domain={[20, 80]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.21 0.006 285.885)",
                        border: "1px solid oklch(1 0 0 / 10%)",
                        borderRadius: "0.5rem",
                      }}
                      formatter={(value: any) => (typeof value === 'number' ? value.toFixed(0) : value)}
                    />
                    <Area type="monotone" dataKey="hrv" stroke="#3b82f6" fillOpacity={1} fill="url(#colorHRV)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground mt-2">ms</p>
            </div>
          </CardContent>
        </Card>

        {/* Cognitive Panel */}
        <Card className="bg-card border-border lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-500" />
              Cognitive
            </CardTitle>
            <CardDescription>Load & Engagement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Cognitive Load */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">Cognitive Load</span>
                <span className="text-2xl font-bold text-foreground">{currentCogLoad}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${currentCogLoad}%` }}
                ></div>
              </div>
            </div>

            {/* Engagement */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">Engagement</span>
                <span className="text-2xl font-bold text-foreground">{currentEngagement}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${currentEngagement}%` }}
                ></div>
              </div>
            </div>

            {/* Timeline Chart */}
            <div className="h-32 -mx-6 px-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cognitiveData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 10%)" />
                  <XAxis dataKey="time" hide />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.21 0.006 285.885)",
                      border: "1px solid oklch(1 0 0 / 10%)",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Line type="monotone" dataKey="cognitiveLoad" stroke="#3b82f6" dot={false} strokeWidth={1.5} />
                  <Line type="monotone" dataKey="engagement" stroke="#10b981" dot={false} strokeWidth={1.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Emotional Panel */}
        <Card className="bg-card border-border lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              Emotional
            </CardTitle>
            <CardDescription>State & Intent</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Emotion Radar */}
            <div className="h-40 -mx-6">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={emotionRadarData}>
                  <PolarGrid stroke="oklch(1 0 0 / 10%)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: "oklch(0.85 0.005 65)" }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: "oklch(0.85 0.005 65)" }} />
                  <Radar name="Emotion" dataKey="value" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Intent Probabilities */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase">Intent Probabilities</p>
              {intentProbabilities.map((intent) => (
                <div key={intent.label} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{intent.label}</span>
                  <span className="text-sm font-bold text-primary">{(intent.value * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Narrative Summary */}
      {isSessionActive && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Narrative State</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed">
              User is currently in a state of <span className="font-semibold text-blue-400">focused attention</span> with{" "}
              <span className="font-semibold text-green-400">moderate engagement</span>. Physiological readings indicate{" "}
              <span className="font-semibold text-yellow-400">stable baseline stress</span>. Cognitive load is{" "}
              <span className="font-semibold">optimal</span> for task completion.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

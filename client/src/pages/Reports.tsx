import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, BarChart3 } from "lucide-react";
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { exportReportToPDF, exportReportToJSON } from "@/lib/exportUtils";
import { useState } from "react";
import { toast } from "sonner";

const reportData = [
  { time: "0", hr: 70, cogLoad: 30, engagement: 60 },
  { time: "5", hr: 72, cogLoad: 35, engagement: 65 },
  { time: "10", hr: 75, cogLoad: 45, engagement: 70 },
  { time: "15", hr: 78, cogLoad: 55, engagement: 75 },
  { time: "20", hr: 80, cogLoad: 60, engagement: 72 },
];

const insightsData = [
  { label: "Peak Cognitive Load", value: "60%", time: "20 min" },
  { label: "Avg Heart Rate", value: "75 BPM", time: "Session" },
  { label: "Engagement Level", value: "72%", time: "Average" },
];

export default function Reports() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    try {
      setIsExporting(true);
      await exportReportToPDF("report-content", "NeuroTwinOS-Report.pdf");
      toast.success("Report exported to PDF successfully!");
    } catch (error) {
      toast.error("Failed to export report to PDF");
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportJSON = () => {
    try {
      setIsExporting(true);
      const reportDataObj = {
        sessionId: "session-123",
        date: "November 24, 2024",
        duration: "15 minutes",
        narrative:
          "During this 15-minute session, the user demonstrated strong cognitive engagement with stable emotional baseline.",
        insights: [
          "Peak cognitive load at 20 minutes",
          "Stable heart rate throughout session",
          "High engagement levels indicate effective task approach",
        ],
        metrics: {
          avgHeartRate: 75,
          avgCognitiveLoad: 60,
          avgEngagement: 72,
        },
      };
      exportReportToJSON(reportDataObj, "NeuroTwinOS-Report.json");
      toast.success("Report exported to JSON successfully!");
    } catch (error) {
      toast.error("Failed to export report to JSON");
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analysis Reports</h1>
          <p className="text-muted-foreground mt-1">View detailed insights and narratives from your sessions</p>
        </div>
      </div>

      {/* Sample Report */}
      <Card className="bg-card border-border" id="report-content">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Session Report - November 24, 2024</CardTitle>
              <CardDescription>10:30 AM - 10:45 AM (15 minutes)</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={handleExportPDF} disabled={isExporting}>
              <Download className="w-4 h-4 mr-2" />
              {isExporting ? "Exporting..." : "Export PDF"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Executive Summary */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Executive Summary</h3>
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <p className="text-foreground leading-relaxed">
                During this 15-minute session, the user demonstrated{" "}
                <span className="font-semibold text-blue-400">strong cognitive engagement</span> with{" "}
                <span className="font-semibold text-green-400">stable emotional baseline</span>. Physiological metrics show a
                gradual increase in heart rate, consistent with increasing cognitive load. The user maintained{" "}
                <span className="font-semibold text-yellow-400">high focus</span> throughout the session with minimal stress
                indicators.
              </p>
            </div>
          </div>

          {/* Key Insights */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Key Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {insightsData.map((insight, idx) => (
                <Card key={idx} className="bg-muted/50 border-border">
                  <CardContent className="pt-6">
                    <p className="text-xs text-muted-foreground uppercase mb-2">{insight.label}</p>
                    <p className="text-2xl font-bold text-foreground">{insight.value}</p>
                    <p className="text-xs text-muted-foreground mt-2">{insight.time}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Timeline Analysis */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Timeline Analysis</h3>
            <div className="h-64 bg-muted/30 rounded-lg p-4 border border-border">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={reportData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 10%)" />
                  <XAxis dataKey="time" label={{ value: "Minutes", position: "insideBottomRight", offset: -5 }} />
                  <YAxis label={{ value: "Value", angle: -90, position: "insideLeft" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.21 0.006 285.885)",
                      border: "1px solid oklch(1 0 0 / 10%)",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="hr" stroke="#ef4444" strokeWidth={2} name="Heart Rate" />
                  <Line type="monotone" dataKey="cogLoad" stroke="#3b82f6" strokeWidth={2} name="Cognitive Load" />
                  <Line type="monotone" dataKey="engagement" stroke="#10b981" strokeWidth={2} name="Engagement" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Fusion Engine Analysis */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Fusion Engine Analysis</h3>
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-4">Signal contribution to final cognitive state estimation:</p>
              <div className="space-y-3">
                {[
                  { label: "rPPG (Physiological)", value: 35 },
                  { label: "Voice Prosody (Emotional)", value: 30 },
                  { label: "Micro-expressions (Behavioral)", value: 25 },
                  { label: "Speech Patterns (Cognitive)", value: 10 },
                ].map((signal, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-foreground">{signal.label}</span>
                      <span className="text-sm font-bold text-primary">{signal.value}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                        style={{ width: `${signal.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Actionable Recommendations</h3>
            <div className="space-y-3">
              {[
                "Continue current focus strategy - high engagement levels indicate effective task approach",
                "Monitor heart rate trend - gradual increase suggests sustained effort, consider brief breaks",
                "Maintain current environment - stable emotional baseline indicates optimal working conditions",
              ].map((rec, idx) => (
                <div key={idx} className="flex gap-3 p-3 bg-muted/50 rounded-lg border border-border">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-sm text-foreground">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Export Options */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button variant="outline" className="flex-1" onClick={handleExportPDF} disabled={isExporting}>
              <FileText className="w-4 h-4 mr-2" />
              {isExporting ? "Exporting..." : "Export as PDF"}
            </Button>
            <Button variant="outline" className="flex-1" onClick={handleExportJSON} disabled={isExporting}>
              <BarChart3 className="w-4 h-4 mr-2" />
              {isExporting ? "Exporting..." : "Export as JSON"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

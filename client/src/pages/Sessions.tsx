import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Trash2, Eye } from "lucide-react";

const mockSessions = [
  {
    id: 1,
    date: "2024-11-24",
    time: "10:30 AM",
    duration: "15 min",
    state: "Focused",
    hrAvg: 72,
    cogLoad: 65,
  },
  {
    id: 2,
    date: "2024-11-23",
    time: "2:15 PM",
    duration: "20 min",
    state: "Calm",
    hrAvg: 68,
    cogLoad: 45,
  },
  {
    id: 3,
    date: "2024-11-22",
    time: "9:00 AM",
    duration: "12 min",
    state: "Stressed",
    hrAvg: 85,
    cogLoad: 78,
  },
];

export default function Sessions() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sessions</h1>
          <p className="text-muted-foreground mt-1">View and manage your analysis sessions</p>
        </div>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {mockSessions.map((session) => (
          <Card key={session.id} className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="font-semibold text-foreground">{session.date} at {session.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Duration: {session.duration}</p>
                    </div>
                    <div className="text-right">
                      <div className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary">
                        {session.state}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Avg Heart Rate</p>
                      <p className="text-lg font-bold text-foreground">{session.hrAvg} BPM</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Cognitive Load</p>
                      <p className="text-lg font-bold text-foreground">{session.cogLoad}%</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {mockSessions.length === 0 && (
        <Card className="bg-card border-border">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No sessions yet</h3>
            <p className="text-muted-foreground">Start a new session from the Dashboard to begin analyzing</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import { auth } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { getSql } from "@/lib/db";
import { formatTrackName } from "@/lib/tracks";
import { formatDate } from "@/lib/utils";

type Session = {
  race_id: string;
  created_at: Date;
  track: string;
  best_lap_time: string;
  race_type: string;
};

export default async function Home() {
  const { userId } = await auth.protect();

  let sessions: Session[] = [];
  let hasDataError = false;

  try {
    const sql = getSql();
    sessions = (await sql`
      SELECT *
      FROM races
      WHERE clerk_user_id = ${userId}
      ORDER BY created_at DESC
    `) as Session[];
  } catch (error) {
    console.error("Could not load sessions", error);
    hasDataError = true;
  }

  return (
    <main className="min-h-screen bg-zinc-50/80 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Dashboard</h1>
            <p className="text-sm text-zinc-500">Overview of your recent karting sessions and lap times.</p>
          </div>
          
          <Link className={buttonVariants()} href="/add-session">Add Session</Link>
        </div>

        {/* Sessions Data Card */}
        <Card className="border-zinc-200/60 shadow-sm overflow-hidden">
          <CardHeader className="flex items-center justify-between border-b border-zinc-100 bg-white pb-4">
            <CardTitle className="text-lg">Recent Sessions</CardTitle>
            <Link className={buttonVariants()} href="/analysis">See full analysis</Link>
          </CardHeader>

          <CardContent className="bg-white p-0">
          {hasDataError ? (
              <div className="p-8 text-center text-zinc-500">
                We could not load your sessions right now. Please try again shortly.
              </div>
            ) : sessions.length === 0 ? (
              <div className="p-8 text-center text-zinc-500">
                No sessions yet. Time to hit the track!
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-zinc-50/50">
                  <TableRow>
                    <TableHead className="text-left">Date</TableHead>
                    <TableHead className="w-[250px]">Track</TableHead>
                    <TableHead>Best Lap</TableHead>
                    <TableHead className="text-right">Session Type</TableHead>
                  </TableRow>
                </TableHeader>
              
                <TableBody>
                  {sessions.map((session) => (
                    <TableRow key={session.race_id} className="hover:bg-zinc-50/80 transition-colors">
                      <TableCell className="font-medium text-zinc-900">{formatDate(session.created_at)}</TableCell>
                      <TableCell className="font-medium text-zinc-900">{formatTrackName(session.track)}</TableCell>
                      
                      {/* font-mono makes numbers align beautifully */}
                      <TableCell className="font-mono text-zinc-600">{session.best_lap_time}s</TableCell>
                      
                      <TableCell className="text-right">
                        {/* This span creates a sleek little "pill" badge for the race type */}
                        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800">
                          {session.race_type}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

      </div>
    </main>
  );
}
import AddSessionForm from "@/components/AddSessionForm";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getSql } from "@/lib/db";
import { getTrackOptions } from "@/lib/tracks";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";


export default async function AddSessionPage(){
    const { userId } = await auth.protect();

    let tracks: string[] = [];
    let hasDataError = false;

    try {
        const sql = getSql();

        // Tracks this user has raced at before, so ones they added show up in the dropdown
        const userTracks = await sql`
            SELECT MIN(TRIM(track)) AS track
            FROM races
            WHERE clerk_user_id = ${userId} AND TRIM(track) <> ''
            GROUP BY LOWER(TRIM(track))
        `;
        tracks = getTrackOptions(userTracks.map((row) => row.track));
    } catch (error) {
        console.error("Could not load tracks", error);
        hasDataError = true;
    }

    // Saving needs the database too, so don't let someone fill in a form that can't be saved
    if (hasDataError) {
        return (
            <div className="space-y-6 max-w-2xl mt-4 mx-auto py-12">
                <Link className={buttonVariants()} href="/">Back</Link>
                <Card className="border-zinc-200/60 shadow-sm overflow-hidden">
                    <CardContent className="bg-white p-8 text-center text-zinc-500">
                        We could not load the session form right now. Please try again shortly.
                    </CardContent>
                </Card>
            </div>
        )
    }

    return(
        <AddSessionForm tracks={tracks} />
    )
}

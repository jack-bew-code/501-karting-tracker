import AddSessionForm from "@/components/AddSessionForm";
import { getTrackOptions } from "@/lib/tracks";
import { auth } from "@clerk/nextjs/server";
import { neon } from "@neondatabase/serverless";


export default async function AddSessionPage(){
    const { userId } = await auth.protect();

    const sql = neon(process.env.DATABASE_URL!);

    // Tracks this user has raced at before, so ones they added show up in the dropdown
    const userTracks = await sql`
        SELECT MIN(TRIM(track)) AS track
        FROM races
        WHERE clerk_user_id = ${userId} AND TRIM(track) <> ''
        GROUP BY LOWER(TRIM(track))
    `;

    return(
        <AddSessionForm tracks={getTrackOptions(userTracks.map((row) => row.track))} />
    )
}

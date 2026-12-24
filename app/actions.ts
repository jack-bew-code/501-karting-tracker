"use server"

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { type SessionData, formSchema} from "@/lib/schemas";
import { getSql } from "@/lib/db";

export async function createSession(data: SessionData){
    const { userId } = await auth.protect();
    const sql = getSql();

    const validData = formSchema.parse(data)
    await sql `
        INSERT INTO races (
            clerk_user_id,
            race_type,
            best_lap_time,
            track,
            indoor,
            temp,
            track_condition,
            event_type,
            kart_info
        )
        VALUES (
            ${userId},
            ${validData.race_type},
            ${validData.best_lap_time},
            ${validData.track},
            ${validData.indoor},
            ${validData.temp},
            ${validData.track_condition},
            ${validData.event_type},
            ${validData.kart_info}
        );
    `
    revalidatePath('/');
    revalidatePath('/analysis')
    redirect('/');
}
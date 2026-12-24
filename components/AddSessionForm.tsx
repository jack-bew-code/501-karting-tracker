"use client"

import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createSession } from "@/app/actions"
import { formSchema, SESSION_TYPES } from "@/lib/schemas"
import TrackCombobox from "@/components/TrackCombobox"
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { Button } from "@/components/ui/button";


export default function AddSessionForm({ tracks }: { tracks: string[] }){
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            best_lap_time: "",
            track: "",
            indoor: false,
            temp: 0,
            track_condition: "",
            event_type: "",
            kart_info: ""
        }
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            await createSession(values)
            console.log("Session Saved")
        } catch (error) {
            // A successful save redirects to the dashboard by throwing, so let that through
            unstable_rethrow(error)
            form.setError("root", { message: "We could not save your session. Your details are still here, so please try again shortly." })
        }
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mt-4 mx-auto py-12">
            
            <Link className={buttonVariants()} href="/">Back</Link>
            {/* Grid Container: 1 column on mobile, 2 columns on medium screens and up */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
            {/* Track Name & Indoor Checkbox Group */}
                <div className="space-y-2">
                    <label htmlFor="track" className="text-sm font-medium">Track Name</label>
                    <Controller
                        control={form.control}
                        name="track"
                        render={({ field, fieldState }) => (
                            <TrackCombobox
                                {...field}
                                id="track"
                                tracks={tracks}
                                aria-invalid={fieldState.invalid}
                            />
                        )}
                    />
                    {form.formState.errors.track && (
                        <p className="text-sm text-red-500">{form.formState.errors.track.message}</p>
                    )}
                    
                    {/* Checkbox nested inside the same column */}
                    <div className="flex items-center space-x-2 pt-2">
                        <input 
                            type="checkbox" 
                            id="indoor" 
                            className="w-4 h-4 rounded border-gray-300 text-zinc-900 focus:ring-zinc-900"
                            {...form.register("indoor")} 
                        />
                        <label htmlFor="indoor" className="text-sm font-medium">
                            Indoor Track
                        </label>
                    </div>
                </div>
                
                {/* Event Type */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Event Type</label>
                    <Input placeholder="e.g. Club Championship Round 1" {...form.register("event_type")} />
                    {form.formState.errors.event_type && (
                        <p className="text-sm text-red-500">{form.formState.errors.event_type.message}</p>
                    )}
                </div>

                {/* Session Type */}
                <div className="space-y-2">
                    <label htmlFor="race_type" className="text-sm font-medium">Session Type</label>
                    <Controller
                        control={form.control}
                        name="race_type"
                        render={({ field, fieldState }) => (
                            <Select value={field.value ?? null} onValueChange={field.onChange} inputRef={field.ref}>
                                <SelectTrigger id="race_type" className="w-full" onBlur={field.onBlur} aria-invalid={fieldState.invalid}>
                                    <SelectValue placeholder="Choose a session type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {SESSION_TYPES.map((type) => (
                                        <SelectItem key={type} value={type}>{type}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    {form.formState.errors.race_type && (
                        <p className="text-sm text-red-500">{form.formState.errors.race_type.message}</p>
                    )}
                </div>

                {/* Best Lap Time */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Best Lap Time</label>
                    <Input placeholder="e.g. 43.125" {...form.register("best_lap_time")} />
                    {form.formState.errors.best_lap_time && (
                        <p className="text-sm text-red-500">{form.formState.errors.best_lap_time.message}</p>
                    )}
                </div>

                {/* Track Conditions */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Track Conditions</label>
                    <Input placeholder="e.g. Dry, Damp, Wet" {...form.register("track_condition")} />
                    {form.formState.errors.track_condition && (
                        <p className="text-sm text-red-500">{form.formState.errors.track_condition.message}</p>
                    )}
                </div>

                {/* Temperature */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Temperature (°C)</label>
                    <Input 
                        type="number" 
                        placeholder="e.g. 15" 
                        {...form.register("temp", { valueAsNumber: true })} 
                    />
                    {form.formState.errors.temp && (
                        <p className="text-sm text-red-500">{form.formState.errors.temp.message}</p>
                    )}
                </div>

                {/* Kart Info - Spans both columns so it has plenty of room to type */}
                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Kart Info / Setup</label>
                    <Input placeholder="e.g. Rotax Max, Slick tires, 12/80 gearing" {...form.register("kart_info")} />
                    {form.formState.errors.kart_info && (
                        <p className="text-sm text-red-500">{form.formState.errors.kart_info.message}</p>
                    )}
                </div>

            </div>

            {form.formState.errors.root && (
                <p role="alert" className="text-sm text-red-500">{form.formState.errors.root.message}</p>
            )}

            {/* Full-width submit button */}
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save Session"}
            </Button>
        </form>
    )
}
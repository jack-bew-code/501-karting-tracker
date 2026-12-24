"use client"

import { useState, type ComponentProps } from "react"
import { PlusIcon } from "lucide-react"
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { cleanTrackName, findTrack } from "@/lib/tracks"

type TrackComboboxProps = Omit<ComponentProps<typeof ComboboxInput>, "value" | "onChange"> & {
    tracks: string[]
    value: string
    onChange: (track: string) => void
}

export default function TrackCombobox({ tracks, value, onChange, ...inputProps }: TrackComboboxProps) {
    const [search, setSearch] = useState("")

    // Offer what was typed as a new track, unless it's already in the list
    const newTrack = cleanTrackName(search)
    const canAdd = newTrack !== "" && !findTrack(newTrack, tracks)
    const options = canAdd ? [...tracks, newTrack] : tracks

    return (
        <Combobox
            items={options}
            value={value || null}
            onValueChange={(track) => onChange(track ?? "")}
            onInputValueChange={setSearch}
            filter={(track: string, query) => track.toLowerCase().includes(cleanTrackName(query).toLowerCase())}
            autoHighlight
        >
            <ComboboxInput placeholder="Choose a track or type a new one" {...inputProps} />
            <ComboboxContent>
                <ComboboxList>
                    {(track: string) => (
                        <ComboboxItem key={track} value={track}>
                            {tracks.includes(track) || track === value ? track : <><PlusIcon /> Add &quot;{track}&quot;</>}
                        </ComboboxItem>
                    )}
                </ComboboxList>
                {!canAdd && (
                    <p className="border-t px-2.5 py-2 text-xs text-muted-foreground">
                        Track not listed? Type its name to add it.
                    </p>
                )}
            </ComboboxContent>
        </Combobox>
    )
}

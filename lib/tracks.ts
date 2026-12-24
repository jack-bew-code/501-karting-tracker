// Tracks every user can pick from. Tracks a user has raced at are added to these.
const DEFAULT_TRACKS = ["Buckmore Park", "Rye House"]

// Removes extra spaces, e.g. " Rye  House " -> "Rye House"
export function cleanTrackName(name: string) {
    return name.trim().replace(/\s+/g, " ")
}

// Finds a track in the list, ignoring capitals and extra spaces
export function findTrack(name: string, tracks: string[]) {
    const cleaned = cleanTrackName(name).toLowerCase()
    return tracks.find((track) => track.toLowerCase() === cleaned)
}

// Shows older entries with the standard spelling, e.g. "Rye house" -> "Rye House"
export function formatTrackName(name: string) {
    return findTrack(name, DEFAULT_TRACKS) ?? cleanTrackName(name)
}

// The dropdown options: the default tracks plus the user's own, without duplicates
export function getTrackOptions(userTracks: string[]) {
    return [...new Set([...DEFAULT_TRACKS, ...userTracks.map(formatTrackName)])].sort()
}

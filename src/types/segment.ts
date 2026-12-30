import type { GeographicPosition } from "./geographic";

export interface Segment {
    id: string;
    name: string;
    start: GeographicPosition;
    end: GeographicPosition;
    distanceMeters: number;
}

export type SegmentStatus =
    | "inactive"
    | "approaching"
    | "active"
    | "complete";

export interface SegmentState {
    segment: Segment;
    distanceToStartMeters: number | null;
    distanceRemainingMeters: number | null;
    status: SegmentStatus;
}
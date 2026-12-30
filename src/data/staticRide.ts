import type { Metric } from '../types/metric';
import type { GeographicPosition } from '../types/geographic';
import type { Segment, SegmentState, SegmentStatus } from '../types/segment';

// static ride metrics
export const power: Metric = {
  id:"1",
  name:"Power",
  value:189,
  unit:"watts"
};

export const speed: Metric = {
  id:"2",
  name:"Speed",
  value:30,
  unit:"kph"
};

export const heartRate: Metric = {
  id:"3",
  name:"Heart Rate",
  value:165,
  unit:"bpm"
};

export const cadence: Metric = {
  id:"4",
  name:"Cadence",
  value:98,
  unit:"rpm"
};

// static geographic positions 
export const positionRider: GeographicPosition = {
  latitude:1
};

const hamburgStart: GeographicPosition = {
  latitude: 7
};

const hamburgEnd: GeographicPosition = {
  latitude: 14
};

export const segmentStatusHamburg: SegmentStatus = "inactive";

// static segment
export const segmentHamburg: Segment = {
  id: "1",
  name: "Hamburg Hill",
  start: hamburgStart,
  end: hamburgEnd,
  distanceMeters: 500
};

export const segmentStateHamburg: SegmentState = {
  segment: segmentHamburg,
  distanceToStartMeters: 250,
  distanceRemainingMeters: null,
  status: segmentStatusHamburg
};
# Cycling Context Engine
## Problem Statement
Cyclists need access to timely, contextually relevant information without diverting their attention from the riding environment to a bike computer.

## Product Vision
A context-aware cycling information system that delivers the right information at the right moment through the least distracting interface.

## First Use Case
- Segment awareness: Approaching a segment, crossing its start line, progress through the segment, and crossing its finish line. Event-driven, context-aware information delivery. 
- MVP: browser-based ride simulator that takes a previously recorded ride, replays the GPS coordinates, detects segments, and displays contextual information.

## Non Goals
- Performanace information: speed, power, heart rate, cadence, training targets, climb progression
- Navigation: upcoming turns, trail junctions, route deviations, directional cues
- Safety: hazards
- Technical assistanace: line assistance on technical terrain
- Social interaction: riders being able to see and/or communicate with each other during a ride
- Specific hardware

## Milestones
1. A simple cycling display. Build and deploy frontend application
2. Upload a GPX file from a ride, display the route on a map, and animate position along it. Simulate riding any route with a suitable GPS recording. 
3. Allow users to define a segment along a route. Detect when the cyclist approaches, starts, and finishes that segment. Tested, independently functioning context engine. 
4. Lightweight backend that supplies segment information to the application, with exploration into integrations such as Strava. Application can consume data from multiple interchangeable providers. 
5. Multiple adapters using the same context engine. The same ride generates multiple distinct information experiences without changing the core logic. 
6. Mobile friendly prototype that consumes real GPS updates instead of simulated ones. End-to-end prototype that works with both recorded and live location data. 
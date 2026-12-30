export default function SegmentNotification({name, distanceToStartMeters}) {
    const shouldShowSegment = distanceToStartMeters <= 500;
    let segmentNotification = null;
    
    if (shouldShowSegment) {
        segmentNotification = name + " segment starting soon";
    }

    return segmentNotification;
}
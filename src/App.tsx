import './App.css';
// import { mockRide } from './data/mockRide';
import MetricCard from './components/MetricCard';
import SegmentNotification from './components/SegmentNotification';

// static ride metrics
const rideData = [
    {id:1, metric:"Power", value:151, unit:"watts"},
    {id:2, metric:"Speed", value:20, unit:"kph"},
    {id:3, metric:"Heart Rate", value:142, unit:"bpm"},
    {id:4, metric:"Cadence", value:87, unit:"rpm"},
  ];

// hardcoded upcoming segment
const upcomingSegment = {
  name: 'Hamburg Trail Climb',
  distanceToStartMeters: 250,
};

function App() {
  const rideList = rideData.map(metric =>
    <div key={metric.id} className="metric-card">
      <MetricCard
        label={metric.metric}
        value={metric.value}
        unit={metric.unit}
      />
    </div>
  )

  return (
    <main>
      <h1>Cycling Context Engine</h1>
      <section>{rideList}</section>
      <section>
        <SegmentNotification
          name={upcomingSegment.name}
          distanceToStartMeters={upcomingSegment.distanceToStartMeters}
          />
      </section>
    </main>
  )
}

export default App

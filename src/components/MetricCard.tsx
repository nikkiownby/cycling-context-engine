interface MetricCardProps {
    label: string;
    value: number;
    unit: string;
}

export default function MetricCard({
    label,
    value,
    unit,
}: MetricCardProps) {
    return (
        <div className="metric-card">
            <p>{label}</p>
            <div className="metric-value"><p>{value}</p></div>
            <p>{unit}</p>
        </div>
    );
}
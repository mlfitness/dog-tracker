"use client";
import React, { useState, useEffect } from 'react';
import TrackingCard from './TrackingCard';

interface DentalLog {
    id: string;
    timestamp: string;
    action: string; // Brushing, Chew, Checkup
}

const DentalTracker = () => {
    const [logs, setLogs] = useState<DentalLog[]>([]);
    const [lastCare, setLastCare] = useState("Unknown");

    useEffect(() => {
        const saved = localStorage.getItem('doggo_dental');
        if (saved) {
            const parsed = JSON.parse(saved);
            setLogs(parsed);
            if (parsed.length > 0) setLastCare(new Date(parsed[0].timestamp).toLocaleDateString());
        }
    }, []);

    const handleLog = () => {
        const action = prompt("Action? (Brushing, Chew, Vet Check)", "Brushing");
        if (!action) return;

        const newLog: DentalLog = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            action
        };

        const updated = [newLog, ...logs];
        setLogs(updated);
        localStorage.setItem('doggo_dental', JSON.stringify(updated));
        setLastCare(new Date(newLog.timestamp).toLocaleDateString());
    };

    return (
        <TrackingCard
            title="Dental Care"
            icon="🦷"
            lastUpdated={lastCare}
            actionLabel="Log Care"
            onAction={handleLog}
            className="border-teal-100"
        >
            <div className="space-y-2">
                {logs.length === 0 && <p className="text-gray-400 italic">No dental care logged.</p>}
                {logs.slice(0, 3).map(l => (
                    <div key={l.id} className="flex justify-between items-center bg-teal-50 p-2 rounded-lg text-sm">
                        <span className="text-teal-900">{l.action}</span>
                        <span className="text-xs text-teal-600">{new Date(l.timestamp).toLocaleDateString()}</span>
                    </div>
                ))}
            </div>
        </TrackingCard>
    );
};

export default DentalTracker;

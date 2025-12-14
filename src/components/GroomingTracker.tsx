"use client";
import React, { useState, useEffect } from 'react';
import TrackingCard from './TrackingCard';

interface GroomingSession {
    id: string;
    timestamp: string;
    type: string; // 'Bath', 'Brushing', 'Pedicure'
    notes: string;
}

const GroomingTracker = () => {
    const [intro, setIntro] = useState(false);
    const [sessions, setSessions] = useState<GroomingSession[]>([]);
    const [lastGroomed, setLastGroomed] = useState<string>("Never");

    useEffect(() => {
        const saved = localStorage.getItem('doggo_grooming');
        if (saved) {
            const parsed = JSON.parse(saved);
            setSessions(parsed);
            if (parsed.length > 0) {
                setLastDisplay(parsed[0].timestamp);
            }
        }
    }, []);

    const setLastDisplay = (ts: string) => {
        setLastGroomed(new Date(ts).toLocaleDateString());
    }

    const handleLog = () => {
        // Simple selection
        const type = prompt("What did you do? (Bath, Brushing, Pedicure)", "Brushing");
        if (!type) return;

        const newSession: GroomingSession = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            type: type,
            notes: ""
        };

        const updated = [newSession, ...sessions];
        setSessions(updated);
        localStorage.setItem('doggo_grooming', JSON.stringify(updated));
        setLastDisplay(newSession.timestamp);
    };

    return (
        <TrackingCard
            title="Grooming"
            icon="✂️"
            lastUpdated={lastGroomed}
            actionLabel="Log Session"
            onAction={handleLog}
            className="border-purple-100" // Subtle differentiation
        >
            <div className="space-y-2">
                {sessions.length === 0 && <p className="text-gray-400 italic">No grooming sessions yet.</p>}
                {sessions.slice(0, 3).map(s => (
                    <div key={s.id} className="flex justify-between items-center bg-purple-50 p-2 rounded-lg text-sm">
                        <span className="font-medium text-purple-900">{s.type}</span>
                        <span className="text-xs text-purple-400">{new Date(s.timestamp).toLocaleDateString()}</span>
                    </div>
                ))}
            </div>
        </TrackingCard>
    );
};

export default GroomingTracker;

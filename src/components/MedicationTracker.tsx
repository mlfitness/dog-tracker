"use client";
import React, { useState, useEffect } from 'react';
import TrackingCard from './TrackingCard';

interface MedLog {
    id: string;
    timestamp: string;
    name: string;
    type: 'Medication' | 'Anti-Tick/Flea';
}

const MedicationTracker = () => {
    const [logs, setLogs] = useState<MedLog[]>([]);
    const [lastDose, setLastDose] = useState("None");

    useEffect(() => {
        const saved = localStorage.getItem('doggo_meds');
        if (saved) {
            const parsed = JSON.parse(saved);
            setLogs(parsed);
            if (parsed.length > 0) setLastDose(new Date(parsed[0].timestamp).toLocaleDateString());
        }
    }, []);

    const handleLog = () => {
        const typeInput = prompt("Type? (1 for Meds, 2 for Tick/Flea)", "1");
        if (!typeInput) return;
        const isTick = typeInput === '2';

        const name = prompt("Name of treatment:", isTick ? "Simparica Trio" : "Antibiotics");
        if (!name) return;

        const newLog: MedLog = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            name,
            type: isTick ? 'Anti-Tick/Flea' : 'Medication'
        };

        const updated = [newLog, ...logs];
        setLogs(updated);
        localStorage.setItem('doggo_meds', JSON.stringify(updated));
        setLastDose(new Date(newLog.timestamp).toLocaleDateString());
    };

    return (
        <TrackingCard
            title="Health & Meds"
            icon="💊"
            lastUpdated={lastDose}
            actionLabel="Log Dose"
            onAction={handleLog}
            className="border-red-100"
        >
            <div className="space-y-2">
                {logs.length === 0 && <p className="text-gray-400 italic">No records yet.</p>}
                {logs.slice(0, 3).map(l => (
                    <div key={l.id} className="flex justify-between items-center bg-red-50 p-2 rounded-lg text-sm">
                        <div>
                            <span className={`text-xs font-bold px-1 rounded mr-2 ${l.type === 'Anti-Tick/Flea' ? 'bg-orange-200 text-orange-800' : 'bg-blue-200 text-blue-800'}`}>
                                {l.type === 'Anti-Tick/Flea' ? 'Tick/Flea' : 'Med'}
                            </span>
                            <span className="text-gray-800">{l.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">{new Date(l.timestamp).toLocaleDateString()}</span>
                    </div>
                ))}
            </div>
        </TrackingCard>
    );
};

export default MedicationTracker;

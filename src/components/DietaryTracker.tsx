"use client";
import React, { useState, useEffect } from 'react';
import TrackingCard from './TrackingCard';

interface Meal {
    id: string;
    timestamp: string; // ISO string
    type: string;
    amount: string;
}

const DietaryTracker = () => {
    const [meals, setMeals] = useState<Meal[]>([]);
    const [lastFed, setLastFed] = useState<string>("No record");

    useEffect(() => {
        const saved = localStorage.getItem('doggo_dietary');
        if (saved) {
            const parsed = JSON.parse(saved);
            setMeals(parsed);
            if (parsed.length > 0) {
                updateLastFed(parsed[0].timestamp);
            }
        }
    }, []);

    const updateLastFed = (timestamp: string) => {
        const date = new Date(timestamp);
        setLastFed(date.toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }));
    };

    const handleAddMeal = () => {
        const newMeal: Meal = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            type: "Standard Meal", // Could be a prompt
            amount: "1 cup", // Could be a prompt
        };

        // In a real app we'd ask details, for now just log "Now" for speed
        // Or let's add a simple prompt logic if we want to be fancy, but simple is better.
        // Let's just log the time for now as "Morning Kibble" or generic.

        // Actually, asking for input is better.
        const type = prompt("Meal type (e.g. Kibble, Wet Food):", "Kibble");
        if (!type) return;
        const amount = prompt("Amount:", "1 cup");
        if (!amount) return;

        newMeal.type = type;
        newMeal.amount = amount;

        const updated = [newMeal, ...meals];
        setMeals(updated);
        localStorage.setItem('doggo_dietary', JSON.stringify(updated));
        updateLastFed(newMeal.timestamp);
    };

    return (
        <TrackingCard
            title="Dietary"
            icon="🍖"
            lastUpdated={lastFed}
            actionLabel="Log Meal"
            onAction={handleAddMeal}
            className="border-blue-100"
        >
            <div className="space-y-2 max-h-40 overflow-y-auto">
                <p className="text-sm font-medium text-gray-500 mb-2">Recent Meals:</p>
                {meals.length === 0 && <p className="text-gray-400 italic">No meals logged yet.</p>}
                {meals.slice(0, 3).map((meal) => (
                    <div key={meal.id} className="flex justify-between items-center bg-secondary/50 p-2 rounded-lg text-sm">
                        <span>{meal.type} ({meal.amount})</span>
                        <span className="text-xs text-gray-400">
                            {new Date(meal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                ))}
            </div>
        </TrackingCard>
    );
};

export default DietaryTracker;

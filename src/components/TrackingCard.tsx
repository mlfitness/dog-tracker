import React from 'react';

interface TrackingCardProps {
    title: string;
    icon: string;
    lastUpdated?: string;
    children?: React.ReactNode;
    actionLabel?: string;
    onAction?: () => void;
    className?: string; // Additional classes
}

const TrackingCard: React.FC<TrackingCardProps> = ({
    title,
    icon,
    lastUpdated,
    children,
    actionLabel,
    onAction,
    className = "",
}) => {
    return (
        <div className={`bg-card text-card-foreground rounded-2xl shadow-sm border border-border p-6 flex flex-col h-full hover:shadow-md transition-shadow duration-200 ${className}`}>
            <div className="flex items-center gap-4 mb-4">
                <div className="bg-secondary p-3 rounded-full text-3xl shadow-sm">
                    {icon}
                </div>
                <div className="flex-1">
                    <div className="inline-block bg-primary/10 px-4 py-1.5 rounded-full">
                        <h3 className="font-bold text-lg text-primary text-center leading-none">{title}</h3>
                    </div>
                    {lastUpdated && (
                        <p className="text-xs text-gray-400 mt-1 ml-1">Updated: {lastUpdated}</p>
                    )}
                </div>
            </div>

            <div className="flex-grow text-gray-600 mb-6 text-sm">
                {children}
            </div>

            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    className="mt-auto w-full bg-primary hover:opacity-90 active:scale-95 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
};

export default TrackingCard;

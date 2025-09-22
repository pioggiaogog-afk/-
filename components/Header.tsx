
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="text-center p-6 md:p-10">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
                    AI Career Portrait Generator
                </span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                Ever wondered what you'd look like as a firefighter or a data scientist? Upload your photo, pick a career, and let our AI bring your professional persona to life.
            </p>
        </header>
    );
}

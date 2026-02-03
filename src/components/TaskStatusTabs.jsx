import React from 'react';

export default function TaskStatusTabs({ tabs, activeTab, setActiveTab }) {
    return (
        <div className="my-2">
            <div className="flex gap-4">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.value;

                    return (
                        <button
                            key={tab.value}
                            onClick={() => setActiveTab(tab.value)}
                            className={`relative px-3 md:px-4 py-2 text-sm font-medium cursor-pointer
                ${isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-700'}
              `}
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-xs whitespace-nowrap">
                                    {tab.label}
                                </span>

                                <span
                                    className={`min-w-[22px] text-center text-xs px-2 py-0.5 rounded-full
                    ${isActive
                                            ? 'bg-primary text-white'
                                            : 'bg-gray-200/70 text-gray-600'
                                        }
                  `}
                                >
                                    {tab.count}
                                </span>
                            </div>

                            {isActive && (
                                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-primary" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
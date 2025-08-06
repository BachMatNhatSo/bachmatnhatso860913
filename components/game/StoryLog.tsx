
import React, { useRef, useEffect } from 'react';
import { GameTurn } from '../../types';

interface StoryLogProps {
    history: GameTurn[];
}

const StoryLog: React.FC<StoryLogProps> = ({ history }) => {
    const endOfLogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endOfLogRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    return (
        <div>
             <div className="max-w-none">
                {history.map((turn, index) => (
                    <div key={index} className="mb-6 animate-fade-in">
                       {turn.playerAction && (
                           <div className="mb-4 italic text-[#a08cb6] p-3 bg-black/20 rounded-lg border border-[#3a2d47]/50 text-base">
                               <span className="font-semibold text-[#c5b5dd]">Hành động của bạn:</span> {turn.playerAction}
                           </div>
                       )}
                       {turn.storyText.split('\n').filter(p => p.trim() !== '').map((paragraph, pIndex) => (
                           <p key={pIndex} className="text-lg leading-loose mb-4 text-[#e8dff5]">{paragraph}</p>
                       ))}
                       {index < history.length - 1 && <hr className="my-6 border-t-2 border-[#3a2d47]/50" />}
                    </div>
                ))}
            </div>
            <div ref={endOfLogRef} />
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
             `}</style>
        </div>
    );
};

export default StoryLog;

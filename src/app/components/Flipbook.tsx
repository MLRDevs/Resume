// Alex Miller
// book for guestbook

'use client';

import HTMLFlipBook from 'react-pageflip';
import React, { useState, useEffect } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
    company: string;
};

type EntryPageProps = {
    entry: User;
    number: number;
}

const EntryPage = React.forwardRef<HTMLDivElement, EntryPageProps>(
    ({ entry, number }, ref) => {
        return (
            <div className="bg-gradient-to-b from-ice-pale via-ice-pale to-ice-frost rounded-xl" ref={ref}>
                <div className="page-inner">
                    <h2>{entry.name}</h2>

                    <div className="divider" />

                    <p>{entry.email}</p>

                    <div className="divider" />

                    <p>{entry.company}</p>
                </div>
            </div>
        );
    }
);

const CoverPage = React.forwardRef<HTMLDivElement>((props, ref) => {
    return (
        <div ref={ref}>
            <div className="h-full w-full flex flex-col items-center justify-center p-10 text-center beach-card">

                <h2 className="text-4xl font-bold text-neon-teal">Guestbook</h2>

                <div className="w-20 h-1 bg-neon-teal m-5" />

                <p className="text-ice-white text-lg">
                    A collection of visitors
                </p>

                <p className="mt-auto text-sm text-gray-400">
                    Established 2025
                </p>
            </div>
        </div>
    )
});

const BackCover = React.forwardRef<HTMLDivElement>((props, ref) => {
    return (
        <div className="bg-white" ref={ref}>
            <div className="h-full w-full flex flex-col items-center justify-center p-10 text-center beach-card">
                
                <h2 className="text-4xl font-bold text-neon-teal">Guestbook</h2>

                <div className="w-20 h-1 bg-neon-teal m-5" />

                <p className="text-ice-white text-lg">
                    Thank you
                </p>
            </div>
        </div>
    )
})

export default function FlipBook({ users }:{ users: User[] }) {

    const [isPortrait, setIsPortrait] = useState(false);

    useEffect(() => {
        const updateLayout = () => {
            setIsPortrait(window.innerWidth < 1200);
        }

        updateLayout();

        window.addEventListener('resize', updateLayout);

        return () => {
            window.removeEventListener('resize', updateLayout);
        }
    }, []);


    return (
        <div className="w-full min-w-0 flex justify-center items-start"
            style={{
                height: '500px',
                overflow: 'clip',
            }}
        >
            <div className="shrink-0">
                <HTMLFlipBook
                    key={isPortrait ? 'portrait' : 'landscape'}
                    width={250}
                    height={400}
                    size="fixed"
                    autoSize={false}
                    usePortrait={isPortrait}
                    showPageCorners={false}
                    startZIndex={0}
                    showCover={true}
                    mobileScrollSupport={true}
                    drawShadow={true}
                    flippingTime={1000}
                    className="flipbook"
                    style={{}}
                    startPage={0}
                    minWidth={250}
                    maxWidth={1000}
                    minHeight={400}
                    maxHeight={1500}
                    maxShadowOpacity={0.5}
                    clickEventForward={true}
                    useMouseEvents={true}
                    swipeDistance={30}
                    disableFlipByClick={false}
                    renderOnlyPageLengthChange={true}
                >
                    {/* cover page */}
                    <CoverPage key="front-cover"/>

                    {/* DB entries */}
                    {users.map((entry, index) => (
                        <EntryPage
                            key={entry.id}
                            entry={entry}
                            number={index + 1}
                        />
                    ))}

                    {/* back cover */}

                </HTMLFlipBook>
            </div>
        </div>
    )
}









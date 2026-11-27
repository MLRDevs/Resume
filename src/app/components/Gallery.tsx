// Alex Miller
// Gallery of images

'use client';

import { useState } from 'react';
import Image from 'next/image';

type GalleryProps = {
    images: {
        src: string,
        alt: string,
    }[];
}

export default function Gallery({
    images,
} : GalleryProps) {

    const slides = images.length > 1
        ? [images[images.length - 1], ...images, images[0]]
        : images;
    
    const [index, setIndex] = useState(1);
    const [transition, setTransition] = useState(true);

    if (images.length === 0) return null;

    const prev = () => {
        if (images.length < 2) return;
        setTransition(true);
        setIndex((i) => i - 1);
    };

    const next = () => {
        if (images.length < 2) return;
        setTransition(true);
        setIndex((i) => i + 1);
    };

    const handleTransitionEnd = () => {
        if (index === slides.length - 1) {
            setTransition(false);
            setIndex(1);
        }
        else if (index === 0) {
            setTransition(false);
            setIndex(images.length);
        }
    };

    return (
        <div className="w-full">
            <div className="relative w-full overflow-hidden rounded-xl">
                <div
                    onTransitionEnd={handleTransitionEnd}
                    className={`flex
                        ${transition
                            ? "transition-transform duration-500 ease-in-out"
                            : ""
                        }
                    `}
                    style={{
                        transform: `translateX(-${index * 100}%)`,
                    }}
                >
                    {slides.map((image, i) => (
                        <div
                            key={`${image.src}-${i}`}
                            className="relative aspect-[16/9] w-full min-w-full shrink-0"
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill={true}
                                sizes="100vw"
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* buttons and dots */}
            <div className="mt-10 flex justify-center  gap-2">

                <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="relative right-10 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/75"
                >
                    &#8592;
                </button>

                {images.map((image, i) => (
                    <button
                        key={`${image.src}-dot-${i}`}
                        type="button"
                        onClick={() => {
                            setTransition(true);
                            setIndex(i + 1);
                        }}
                        aria-label={`Go to image ${index + 1}`}
                        aria-current={
                            index === i + 1 ? "true" : undefined
                        }
                        className={`h-2.5 rounded-full transition-all
                            ${index === i + 1
                                ? "w-6 bg-blue-600"
                                : "w-2.5 bg-gray-300"
                            }    
                        `}
                    />
                ))}

                <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="relative left-10 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/75"
                >
                    &#8594;
                </button>
            </div>
        </div>
    )
}




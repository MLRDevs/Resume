// Alex Miller
// client component for typing text

'use client';

import { TypeAnimation } from "react-type-animation";

export default function TypingAnimation({ text } : { text:string }) {

    return (
        <div className="bg-black text-neon-green font-shareTech font-bold rounded-xl text-2xl p-2 text-center m-1 w-3/4 xl:w-1/2">
            <TypeAnimation
              sequence={[
                1000,
                `${text}`,
                1000,
              ]}
              speed={50}
              repeat={0}
              cursor={true}
              className=""
            />
        </div>
    )
}





// Alex Miller
// About page Resume

"use client"

import Header from '../components/Header';
import Footer from '../components/Footer';
import Timeline from '../components/Timeline';
import Head from 'next/head';
import dynamic from "next/dynamic";
import BarTitle from '../components/BarTitle';
import IceCard from '../components/IceCard';
import Gallery from '../components/Gallery';


const Map = dynamic(() => import("../components/Map"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

export default function AboutPage() {

    
    return(

        <>
            <Head>
                <title>AM - About</title>
            </Head>
            <div className="bg-navy-blue text-white min-h-screen flex flex-col">

                {/* Header at the top */}
                <Header page="About"/>

                <div className="flex flex-col justify-center items-stretch xl:items-center mx-4 my-10 md:m-10 gap-10">

                    <div className="flex flex-col md:flex-row justify-center items-stretch gap-10">

                        {/* map */}
                        <IceCard className="w-full md:w-1/2 lg:w-1/4" title="Map">
                            <Map />
                        </IceCard>

                        {/* blurb on me */}
                        <IceCard className="w-full md:w-1/2 flex flex-col" title="About Me">
                            <div className="text-left text-ice-white text-lg p-2">
                                I was born and raised in Calumet, MI. I've always been facinated with computers
                                even at a young age. Growing up, I have fixed everything from an xbox and controllers 
                                to tablets, phones, and laptops. I used to take apart our family desktop just to take a look 
                                inside and see how everything works. Computer Science has just always been a thing I've 
                                had a passion for. 
                            </div>
                            <div className="text-left text-ice-white text-lg p-2">
                                I even took that passion into projects not even related to CS. Everything from presentations in some 
                                classes to full scale projects, I took the opportunity I could to use CS. Lots of those projectes were 
                                simple websites with HTML, CSS, and Javascript but they were important and I learned a lot of skills doing it.
                            </div>
                            <div className="text-left text-ice-white text-lg p-2">
                                These skills then took me to Northern Michigan University where I learned everything from Programming, Data 
                                Structures, Networking, Operating Systems, Micro-Architecture, Full-Stack Engineering, Agile Methodologies, and 
                                much much more. Even after graduating, I'm still working on stuff like this in my spare time, learning new skills 
                                and applying them when I can.
                            </div>
                            <div className="text-left text-ice-white text-lg p-2">
                                Below are some cool pictures I've taken in the last few years or so.
                            </div>
                        </IceCard>
                    </div>

                    {/* images */}
                    <div className="w-full xl:w-[80%]">
                        <IceCard title="Gallery">
                            <Gallery
                                images={[
                                    { src: "/images/Bridge.jpg", alt: "Bridge" },
                                    { src: "/images/Chicago.jpg", alt: "Chicago" },
                                    { src: "/images/Fog.jpg", alt: "Fog" },
                                    { src: "/images/Hiking.jpg", alt: "Hiking" },
                                    { src: "/images/Mac.jpg", alt: "Mackinac Bridge" },
                                    { src: "/images/Mountains.jpg", alt: "Mountains" },
                                    { src: "/images/NorthernLights.jpg", alt: "Northern Lights" },
                                    { src: "/images/PinkSky.jpg", alt: "Pink Sunrise" },
                                    { src: "/images/Rink.jpg", alt: "Ice Rink" },
                                    { src: "/images/Rock.jpg", alt: "Me on a Rock" },
                                    { src: "/images/SittingRock.jpg", alt: "Sitting on Rock" },
                                    { src: "/images/SugarLoaf.jpg", alt: "Sugarloaf Mountain" },
                                    { src: "/images/Sunrise.jpg", alt: "Pink Sunrise" },
                                    { src: "/images/Sunrise-2.jpg", alt: "Yellow Sunrise" },
                                    { src: "/images/Sunset.jpg", alt: "Sunset" },
                                    { src: "/images/Waves.jpg", alt: "Rapid Waves" },
                                    { src: "/images/Winter.jpg", alt: "Winter Sky" },
                                ]}
                            />
                        </IceCard>
                    </div>
                    
                </div>

                {/* Footer at the bottom */}
                <Footer />
            </div>
        </>
    );
}
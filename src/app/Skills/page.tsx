// Alex Miller
// Skils page Resume

import Header from '../components/Header';
import Footer from '../components/Footer';
import Codes from '../components/Codes';
import Guestbook from '../components/Guestbook';
import Tree from '../components/Tree';
import Sorts from '../components/Sorts';
import BarTitle from '../components/BarTitle';
import Timeline from '../components/Timeline';
import IceCard from '../components/IceCard';

export const metadata = {
    title: 'AM - Skills'
}


export default function SkillsPage() {

    return (
        <div className="bg-navy-blue text-ice-white min-h-screen flex flex-col">

            {/* Header at the top */}
            <Header page="Skills"/>

            <div className="flex flex-col justify-center items-stretch mx-4 my-10 md:m-10 gap-10">

                <div className="w-full flex flex-col xl:flex-row gap-10">

                    {/* title */}
                    <IceCard className="xl:w-1/2 flex flex-col items-center gap-5" title="Skills">

                        <div className="text-lg text-ice-white p-1">
                            This is an interactive section that showcases my skills. I figured instead 
                            of a list of all my skills, I can do that but I also can physically 
                            <em className="text-icy-blue"> show </em> 
                            them. This in turn not only proves I have these skills, but is also just a fun thing to showcase.
                        </div>
                        <div className="text-lg text-ice-white p-1">
                            In the <span className="text-neon-green font-bold">Skills & Experience</span> section, you'll see a list of a variety of skills as well
                            as my work and education history. These skills are color coded based on how profecient I am with 
                            those skills, from ones I have used extensively to ones I've only used a handful of times. There is 
                            also a dropdown box so you can filter based on a variety of different types.
                        </div>
                        <div className="text-lg text-ice-white p-1">
                            For more specifics about my roles in the jobs I've had, you can see my PDF Resume that is 
                            linked in the footer.
                        </div>
                    </IceCard>

                    {/* skills */}
                    <IceCard className="w-full xl:w-1/2 items-center justify-center" title="Skills & Experience">
                        <Timeline />
                    </IceCard>

                </div>

                {/* Guestbook */}
                <div className="w-full">            
                    <Guestbook />
                </div>

                {/* Algorithms */}
                <IceCard className="w-full" title="Algorithms">

                    <div className="flex flex-col justify-center xl:flex-row gap-5">

                        {/* trees */}
                        <div className="w-full xl:w-1/2 flex flex-col gap-3 items-center">
                            <h3 className="w-full md:w-1/2 text-center bg-gradient-to-b from-ice-frost via-ice-pale to-ice-glacier font-bold text-xl text-nordic-blue p-5 rounded-xl border-2 border-nordic-blue">Tree Traversal</h3>
                            <div className="">
                                <Tree />
                            </div>
                        </div>

                        {/* Sorting */}
                        <div className="w-full xl:w-1/2 flex flex-col gap-3 items-center">
                            <h3 className="w-full md:w-1/2 text-center bg-gradient-to-b from-ice-frost via-ice-pale to-ice-glacier font-bold text-xl text-nordic-blue p-5 rounded-xl border-2 border-nordic-blue">Array Sorting</h3>
                            <div className="">
                                <Sorts />
                            </div>
                        </div>
                    </div>
                    
                </IceCard>

            </div>

            {/* Footer at the bottomn */}
            <Footer />
        </div>
    );
}
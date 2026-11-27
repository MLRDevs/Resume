// Alex Miller
// Project container for each project

import IceCard from './IceCard';
import { FaCode, FaGraduationCap, FaAward, FaDatabase, FaRegLightbulb, FaTools, FaBriefcase, FaProjectDiagram, FaUser } from "react-icons/fa";
import { IoTerminalOutline } from 'react-icons/io5';

type ProjectCardProps = {
    title: string,
    tech: KeyValueItem[],
    description: string,
    link?: string,
}

interface KeyValueItem {
    id: number,
    icon: string,
    tech: string,
}

const ProjectCard = ({ title, tech, description, link }: ProjectCardProps) => {
    return (
        <IceCard title={title} link={link}>
            <div className="flex flex-col gap-5 items-center">
                <div className="flex flex-col gap-5 md:flex-row md:gap-10 justify-center text-lg py-10">
                    <div className="font-normal text-ice-white text-lg md:w-3/4 flex flex-col items-center">
                        <h3 className="text-2xl font-bold text-nordic-blue border-2 border-nordic-blue text-center bg-gradient-to-b from-ice-frost via-ice-pale to-ice-glacier rounded-xl w-full xl:w-[90%]">Description</h3>
                        <div className="font-normal py-5">
                            {description}
                        </div>
                    </div>
                    <div className="font-normal text-ice-white text-lg md:w-1/4 flex flex-col items-center">
                        <h3 className="text-2xl font-bold text-nordic-blue border-2 border-nordic-blue text-center bg-gradient-to-b from-ice-frost via-ice-pale to-ice-glacier rounded-xl w-full xl:w-[90%]">Technologies</h3>
                        <ul className="py-5">
                            {tech.map((item:KeyValueItem) => (
                                <li key={item.id} className="flex gap-3 p-1">
                                    {item.icon === 'Languages'
                                        ? <IoTerminalOutline size={24} />
                                        : item.icon === 'Web Development'
                                            ? <FaCode size={24} />
                                            : item.icon === 'Tools'
                                                ? <FaTools size={24} />
                                                : item.icon === 'Databases'
                                                    ? <FaDatabase size={24} />
                                                    : item.icon === 'Concepts'
                                                        ? <FaRegLightbulb size={24} />
                                                        : <p></p>
                                    }
                                    {item.tech}
                                </li>
                            ))}         
                        </ul>
                    </div>
                </div>
            </div>
        </IceCard>
    );
};

export default ProjectCard;
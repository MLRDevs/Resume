// Alex Miller
// Projects page Resume

import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectCard from '../components/Projectcard';
import BarTitle from '../components/BarTitle';
import Head from 'next/head';
import IceCard from '../components/IceCard';

export const metadata = {
    title: 'AM - Projects'
}

export default function ProjectsPage() {
    return (
        <div className="bg-navy-blue text-ice-white min-h-screen flex flex-col">
            
            {/* header at top of the page */}
            <Header page="Projects"/>

            {/* main section */}
            <div className="flex flex-col justify-center items-stretch mx-4 my-10 md:m-10 gap-10">

                {/* list of projects */}
                <div className="flex flex-col justify-center items-center gap-20">
                    <ProjectCard
                        title='Capture The Flag | Cybersecurity Senior Project | 2024'
                        tech={
                            [
                                {id: 0, icon: 'Web Development', tech: 'Angular'},
                                {id: 1, icon: 'Web Development', tech: 'Node.js'},
                                {id: 2, icon: 'Tools', tech: 'Docker'},
                                {id: 3, icon: 'Databases', tech: 'MySQL'},
                                {id: 4, icon: 'Languages', tech: 'Typescript'},
                                {id: 5, icon: 'Languages', tech: 'Javascript'},
                                {id: 6, icon: 'Concepts', tech: 'Agile'},
                                {id: 7, icon: 'Tools', tech: 'Github'},
                                {id: 8, icon: 'Concepts', tech: 'REST APIs'},
                            ]
                        }
                        description='This was a project that started as a semester long project for my CS495 course on Software Engineering. The goal of this course was to go through each stage of the Software Development Lifecycle working on software that a client would like to be done. This was in collaboration with a fellow NMU CS graduate and the core of the project was a Capture The Flag (CTF) Platform for a professor teaching hands on cybersecurity to his students. This project was my first time doing full-stack engineering and almost all the technologies involved were brand new. The crutch of the project was getting a real time interactive terminal inside of the web browser. We achieved this by using Docker containers on our Node.js server with a websocket connecting the input/output of that to our Angular.js frontend. With the hardest part out of the way, the rest was very easy, using a relationship database to connect multiple different tables and establish the roles for login authentication and database authorization came very naturally as we went along.'
                        link='https://github.com/MLRDevs/CTF'
                    />
                    <ProjectCard
                        title='Northern Kyber | Cybersecurity SaaS Platform | 2025'
                        tech={
                            [
                                {id: 0, icon: 'Web Development', tech: 'React'},
                                {id: 1, icon: 'Web Development', tech: 'Next.js'},
                                {id: 2, icon: 'Web Development', tech: 'TailwindCSS'},
                                {id: 3, icon: 'Web Development', tech: 'Node.js'},
                                {id: 4, icon: 'Languages', tech: 'Typescript'},
                                {id: 5, icon: 'Languages', tech: 'Javascript'},
                                {id: 6, icon: 'Databases', tech: 'PostgreSQL'},
                                {id: 7, icon: 'Concepts', tech: 'Agile'},
                                {id: 8, icon: 'Tools', tech: 'Docker'},
                                {id: 9, icon: 'Tools', tech: 'Github'},
                                {id: 10, icon: 'Concepts', tech: 'REST APIs'},
                                {id: 11, icon: 'Languages', tech: 'Bash'},
                            ]
                        }
                        description="This project it a coninuation of the Senior Project. After graduating and getting good feedback about the Senior Project, we decided to keep working on the concept and make it something that other educators would like to have. This included refactoring the old codebase and moving to a new stack. We moved to a new stack for a few reasons, first off React is a much easier technology to learn off the bat compared to Angular's steep learning curve. We also made this decision since it's never a bad idea to be familiar with more technologies. The focus was designing the platform to be consumer facing along with adding more functionality and features that we didn't previously. The new stack helps with both of those cases, we were able to deploy via Vercel and host a PostgreSQL databse via NeonDB. Feature wise, React makes it simplier to understnad component structure so we were able to be more efficient with the code that we were writing and the things we were trying to do. One thing we always wanted to have was flexibility, and with our main focus on deployment, it made it not possible to use our old code and have to come up with new ways to not only use the containers but for the educators to customize them the way we had before and the way we currently want. This is where Bash comes in, just have a Bash script that runs to initialize everything and let the educator tweak it as much as they want so each assignment is one they truly wanted and works the way they inteded it to. This is everything from flag location, users, permissions, files, the list goes on and on. Anything you can do in Bash you can create a new challenge out of it using the platform and that's a massive part of what makes it so unique and interesting to work on."
                        link='https://northernkyber.com'
                    />
                    <ProjectCard
                        title="Portfolo | Full Stack Site | 2025"
                        tech={
                            [
                                {id: 0, icon: 'Web Development', tech: 'React'},
                                {id: 1, icon: 'Web Development', tech: 'Next.js'},
                                {id: 2, icon: 'Web Development', tech: 'TailwindCSS'},
                                {id: 3, icon: 'Databases', tech: 'PostgreSQL'},
                                {id: 4, icon: 'Languages', tech: 'Typescript'},
                                {id: 5, icon: 'Tools', tech: 'Github'},
                                {id: 6, icon: 'Concepts', tech: 'REST APIs'},
                            ]
                        }
                        description="This is a project I've always wanted to do ever since I first learned HTMl, CSS, and Javascript. After learning some full-stack engineering from the Senior Project, I knew instantly it was something I wanted to continue learning and doing. Before going all in on Northern Kyber, I had to get the foundation of the new technologies that I was working with and that's where this project came in. Not only can I finally get a project done I've always wanted to do but it gave me a really easy way into full-stack engineering when it comes to deployment and that whole side of things. It also allowed me to find a stack I'm comfortable with and can work efficiently before commiting to a much bigger project. It really came at a great time, I graduated and was able to utilize this site to showcase what I know rather than just a list of different technologies for future employers. I was also able to use it as a playground for how I wanted Northern Kyber to work and function. I think that's pretty unique being able to showcase and to this day, I still come back here and update it whether that's a new job or a new design I want to try, whether it's a more professional look or I thought of a way to make a certain section more efficient with less components, it's a true playground."
                        link='https://github.com/MLRDevs/Resume'
                    />
                    <ProjectCard
                        title="Linux Shell | C++ Systems Programming | 2025"
                        tech={
                            [
                                {id: 0, icon: 'Languages', tech: 'C++'},
                                {id: 1, icon: 'Languages', tech: 'Bash'},
                                {id: 2, icon: 'Tools', tech: 'Linux'},
                            ]
                        }
                        description="Most of the projects so far on this page have been full-stack related so I wanted to showcase something that wasn't. This project was a final assignment in my Operating Systems course at NMU. This project involved many different topics we learned as we have been going along in the course. this includes: Threads, Fork, Error Checking, Streams, and much more. The functionality of the shell itself has everything from redirection, semicolon commands, dot commands, bang commands, changing the prompt, command history, and more. C++ is the language I feel the most comfortable in as most of my undergrad was done in C++ and this project is just a slice of it."
                        link='https://github.com/MLRDevs/CS_Projects/blob/master/CourseWork/Operating_Systems/Linux_Shell/Shell.cpp'
                    />
                    <ProjectCard
                        title="RNGeo | Google Play Mobile Game | 2022"
                        tech={
                            [
                                {id: 0, icon: 'Languages', tech: 'C#'},
                                {id: 1, icon: 'Tools', tech: 'Unity'},
                            ]
                        }
                        description="Early into my CS career, I was interested in making games like many people in CS. This was my first and only one I have published. It was for me to learn the Unity game engine and C#. It was a simple Flappy Bird clone with some changes and features. The best part about it was that was when I learned that game development, like many other specific CS professions, are a lot more than just programming. This was a way for me to open up the creative side of me with pixel art and really nail the visuals of the game itself which you do not think a lot of when you think of CS. It started with the simple, I am going to try and change this color, then I do and I turn to something else and ask okay let's change this and that kind of iterative and outgoing mindset is what got me excited to work on it and eventually publish. Unfortunately, it is no longer on the Google Play store since my account was unactive for so long, but it taught me a lot and they were skills I was able to extend more into another game development project later in my college career."
                    />
                </div>


            </div>

            {/* footer at the bottom of the page */}
            <Footer />
        </div>
    );
}
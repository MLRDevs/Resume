// Alex Miller
// Landing page Resume

import Header from './components/Header';
import Footer from './components/Footer';
import { FaCode, FaServer, FaTools, FaClipboardCheck } from "react-icons/fa";
import BarTitle from './components/BarTitle';
import Link from 'next/link';
import IceCard from './components/IceCard';
import TypingAnimation from './components/TypingAnimation';

export const metadata = {
  title: 'AM - Home'
}

const HomePage = () => (
  <div className="flex flex-col justify-center min-h-screen bg-navy-blue">

    {/* The Header appears at the top */}
    <Header page="Home" />

    <div className="flex flex-col justify-center items-stretch mx-4 my-10 md:m-10 gap-10">

      <div className="flex flex-col sm:flex-row gap-10 justify-center items-center">

        {/* image of me */}
        <div className="">
          <img
            src="/images/me.jpg"
            alt="Picture of Me"
            className="w-64 h-64 sm:w-96 sm:h-96 object-cover rounded-full animate-glow-pulse ring-5 ring-neon-teal"
          />
        </div>

        {/* introduction */}
        <div className="flex flex-col text-3xl text-center sm:w-3/4 md:w-1/2">
          <div className="text-ice-white">
            Hello, I'm Alex and I'm a
          </div>
          <div className="flex flex-col justify-center items-center">
            
            <div className="flex justify-center items-center w-full m-5">
              <TypingAnimation text="Software Engineer" />
            </div>

            <div className="text-ice-white text-xl">
              Computer Science graduate with professional experience in biometric quality assurance. Experienced in full-stack 
              developing containerized applications, real time communication systems, and database driven solutions. Strong 
              foundation in software engineering, adapting to complex systems, and troubleshooting.
            </div>
            <Link 
              href='/Miller_Alex_Resume.pdf'
              title="Resume"
              className="p-2 rounded-xl text-lg font-bold mt-10 text-ice-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition"
            >
              Resume
            </Link>
          </div>
        </div>
      </div>

      {/* sections */}
      <div className="flex flex-col xl:flex-row xl:items-stretch gap-5 text-left text-2xl mt-10">
        
        <IceCard className="xl:w-1/2" title="Quick Facts About Me">
          <div className="text-lg flex flex-col justify-center items-center gap-10">
            <ul className="list-disc">
              <li>Born and raised in the Upper Peninsula of Michigan</li>
              <li>
                Hockey fan
                <span className="text-red-500 bg-black rounded-xl p-1 ml-1 font-bold"> #LGRW </span>
              </li>
              <li>Build stuff like this in my spare time, always learning</li>
              <li>Bowling was my sport growing up</li>
            </ul>
            <Link
              href="/About"
              title="About Me"
              className="p-2 rounded-xl text-ice-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition font-bold w-50"
            >
              Check out more here
            </Link>
          </div>
        </IceCard>

        <IceCard className="text-ice-white xl:w-1/2" title="About This Site">
          <div className="text-lg">
            <div>
              This site itself is a big project of mine. It was first built my first time using React and Nextjs. 
              Since then, my skills have improved and it has been updated a few times reflecting those improved skills. 
              This site is built with the following technologies:
            </div>
          </div>

          {/* whole list */}
          <div className="flex flex-col sm:flex-row gap-10 mt-10 text-lg">
            
            <div className="flex flex-col sm:w-1/3 items-center">
              <div className="flex items-center justify-center gap-2 text-black bg-gradient-to-t from-bright-lake to-neon-teal rounded-xl p-1 mb-2">
                <FaCode size={20}/>
                <h2>Frontend</h2>
              </div>
              <ul className="list-disc">
                <li>React</li>
                <li>TypeScript</li>
                <li>TailwindCSS</li>
              </ul>
            </div>

            <div className="flex flex-col sm:w-1/3 items-center">
              <div className="flex items-center justify-center gap-2 text-black bg-gradient-to-t from-bright-lake to-neon-teal rounded-xl p-1 mb-2">
                <FaServer size={20}/>
                <h2>Backend</h2>
              </div>
              <ul className="list-disc">
                <li>Next.js</li>
                <li>PostgreSQL</li>
                <li>REST APIs</li>
              </ul>
            </div>

            <div className="flex flex-col sm:w-1/3 items-center">
              <div className="flex items-center justify-center gap-2 text-black bg-gradient-to-t from-bright-lake to-neon-teal rounded-xl p-1 mb-2">
                <FaClipboardCheck size={20}/>
                <h2>Production</h2>
              </div>
              <ul className="list-disc">
                <li>Vercel</li>
                <li>NeonDB</li>
              </ul>
            </div>


          </div>
        </IceCard>
        

        
      </div>
      

    </div>

    {/* The Footer appears at the bottom */}
    <Footer />
  </div>
);

export default HomePage;

// Alex Miller
// Ice Card design for blocks of stuff

'use client';

import { motion } from 'framer-motion';
import BarTitle from './BarTitle';
import type { ReactNode } from 'react';

export default function IceCard({ 
    children, 
    title, 
    className = '',
    link = ''
} : { 
    children:ReactNode, 
    title:string,
    className?:string,
    link?:string 
}) {


    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`${className} flex-1`}
        >
            <div className="w-full h-full navy-card animate-glow-pulse ring-5 ring-neon-teal items-center">
                <div className="bg-black text-neon-green font-shareTech font-bold rounded-t-xl w-full text-center p-1 text-3xl">
                    {title}
                    {link
                        ? <span> | <a className="underline text-blue-500 hover:text-blue-600" href={link} target='__blank'>Link</a></span>
                        : ''
                    }
                </div>
                <div className="w-full min-w-0 box-border p-10">
                    {children}
                </div>
            </div>
        </motion.div>
    )
}






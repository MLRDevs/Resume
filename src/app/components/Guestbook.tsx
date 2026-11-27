// Alex Miller
// Guestbook component for Skills page

'use client'

import { useEffect, useState } from 'react';
import { ErrorAlert } from './Alerts';
import BarTitle from './BarTitle';
import IceCard from './IceCard';
import FlipBook from './Flipbook';

type User = {
    id: number;
    name: string;
    email: string;
    company: string;
}


const Guestbook = () => {

    const [users, setUsers] = useState<User[]>([]);
    const [formdata, setFormdata] = useState({ name: '', email: '', company: ''});
    const [errors, setErrors] = useState<{ [key:string]:boolean}>({});

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/users');
            const data = await res.json();
            
            if (Array.isArray(data)) {
                setUsers(data);
            }
            else {
                console.error('Expected array but got:', data);
            }
        }
        catch (err) {
            console.error('Failed to get users:', err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // set the errors
        const newErrors: { [key:string]:boolean } = {};

        if (!formdata.email) newErrors.email = true;
        if (!formdata.company) newErrors.company = true;
        if (!formdata.name) newErrors.name = true;

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            ErrorAlert('Must enter all fields');
            return;
        }        


        await fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(formdata)
        });
        setFormdata({ name: '', email: '', company: '' });
        fetchUsers();
    };

    const inputClass = (field: string) => {
        return `text-icy-blue px-2 rounded-md border border-gray-300 focus:outline-none focus:ring-3 focus:border-none ${errors[field] ? 'border-red-500 ring-red-500' : 'focus-ring-blue-500'}`;
    }

    return (
        <IceCard className="w-full" title="Guestbook">
            <div className="flex flex-col md:flex-row w-full gap-5 min-w-0">
                
                {/* blurb */}
                <div className="flex flex-col items-center justify-center gap-5 w-full md:w-1/3 min-w-0">
                    <div className="text-lg text-ice-white">
                        This is the Guestbook. There is a form you can fill out and it will 
                        be placed into the PostgreSQL Database and displayed here in the 
                        table. This is a kind of way to mark that you've visited this page 
                        and took a look around. Also displays my backend skills with RESTful APIs.
                    </div>

                    {/* form to add */}
                    <div className="flex flex-col gap-5 items-center w-full md:w-1/2">
                        <form className="py-10 flex flex-col items-center gap-5" onSubmit={handleSubmit}>
                            <div className="flex flex-col justify-center items-center gap-5">
                                
                                {/* name */}
                                <div className="flex flex-col items-center gap-2">
                                    <label className="text-neon-teal font-bold text-lg">Name</label>
                                    <input
                                        type="text"
                                        value={formdata.name}
                                        onChange={(e) => setFormdata({ ...formdata, name: e.target.value })}
                                        placeholder="first last"
                                        className={inputClass('name')}
                                    />
                                </div>
                                
                                {/* email */}
                                <div className="flex flex-col items-center gap-2">
                                    <label className="text-neon-teal font-bold text-lg">Email</label>
                                    <input
                                        type="text"
                                        value={formdata.email}
                                        onChange={(e) => setFormdata({ ...formdata, email: e.target.value })}
                                        placeholder="you@example.com"
                                        className={inputClass('email')}
                                    />
                                </div>

                                {/* company / location */}
                                <div className="flex flex-col items-center gap-2">
                                    <label className="text-neon-teal font-bold text-lg">Company / Location </label>
                                    <input
                                        type="text"
                                        value={formdata.company}
                                        onChange={(e) => setFormdata({ ...formdata, company: e.target.value })}
                                        placeholder="company X at Y"
                                        className={inputClass('company')}
                                    />
                                </div>
                            </div>

                            {/* submission */}
                            <button
                                type="submit"
                                className="p-1 rounded-xl text-ice-white font-bold bg-green-500 hover:bg-green-600 active:bg-green-700 transition"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>

                {/* book */}
                <div className="w-full md:w-2/3 min-w-0 flex justify-center overflow-x-auto">
                    <FlipBook users={users} />
                </div>
            </div>
            
        </IceCard>
    )
}



export default Guestbook;


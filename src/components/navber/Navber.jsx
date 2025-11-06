import React from 'react';

const Navber = () => {
    return (
        <nav className='shadow-md mb-4 bg-purple-100 border-b-2 border-purple-200'>
            <div className="container mx-auto flex justify-between items-center p-4">
                <div>
                    <h2 className='md:text-xl text-sm font-bold'>PH University</h2>
                </div>
                <div className='flex items-center'>
                    <ul className="flex gap-4">
                        <li className='text-sm text-gray-500'><a href="/">Home</a></li>
                        <li className='text-sm text-gray-500'><a href="/">Faculty</a></li>
                        <li className='text-sm text-gray-500'><a href="/">Students</a></li>
                        <li className='text-sm text-gray-500'><a href="/">Contac</a></li>
                        <li className='text-sm text-gray-500'><a href="/"></a></li>
                    </ul>
                    <button className='px-4 py-2 rounded-lg hover:cursor-pointer bg-purple-600 text-white'>+ New Assignment</button>
                </div>
            </div>
        </nav>
    );
};

export default Navber;
import React, {useState} from 'react';

const ImageSearch = ({setSearch}) => {
    const [term, setTerm] = useState('');
    const onSubmit = (e) => {
        e.preventDefault();
        setSearch(term);
    }
    return (
        <div className='max-w-sm mx-auto'>
            <form onSubmit={onSubmit} className="w-full mt-3">
               <div className="flex items-center">
                    <input type="text"
                           placeholder="Search..."
                       className="rounded-lg shadow-lg m-2 px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full"
                       onChange={(e) => setTerm(e.target.value)} value={term}/>
                <button className="px-3 py-2 m-2 rounded-lg shadow-lg text-white bg-purple-500 hover:bg-purple-400
                 transition transform hover:scale-105" type="submit">
                    Search
                </button>
               </div>
            </form>
        </div>
    );
};

export default ImageSearch;
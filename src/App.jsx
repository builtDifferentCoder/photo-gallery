import React, {useEffect, useState} from 'react';
import ImageCard from "./ImageCard.jsx";
import ImageSearch from "./ImageSearch.jsx";

const App = () => {
    const apiKey=import.meta.env.VITE_PIXABAY_KEY
    console.log(apiKey)
    const [term,setTerm]=useState("");
    const [loading,setLoading]=useState(true);
    const [images,setImages]=useState([]);
    useEffect(()=>{
       const fetchImages=async()=>{
           try {
               const res = await fetch(`https://pixabay.com/api/?key=${apiKey}&q=${term}&image_type=photo`)
               const data=await res.json()
               setImages(data.hits)
               setLoading(false);
           } catch (e) {
               console.log(e)
           }
       }
       fetchImages();
    },[term])
    return (
        <div className="container mx-auto">
            <ImageSearch setSearch={text => setTerm(text)}/>
            <div className="grid grid-cols-3 gap-4">
                {loading&&<div className="max-w-sm mx-auto text-center w-full">
                    <h2 className="text-2xl font-extrabold">Loading...</h2>
                </div>}
                {!loading&&(images.map(image=>(
                    <ImageCard image={image} key={image.id}/>
                )))}
            </div>
        </div>
    );
};

export default App;
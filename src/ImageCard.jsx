import React from 'react';


const ImageCard = ({image}) => {
    const tags = image.tags.split(',');
    return (
        <div className="max-w-sm mx-auto overflow-hidden rounded-xl px-6 py-4">
            <img
                src={image.webformatURL}
                alt="image" className="w-full rounded-xl"/>
            <div className="px-4 py-4">
                <div className="text-purple-500 font-bold">
                    By {image.user}
                </div>
                <ul className="text-gray-600 mr-2">
                    <li className="py-1">Downloads:<strong>{image.downloads}</strong>
                    </li>
                    <li className="py-1">Likes:<strong>{image.likes}</strong>
                    </li>
                    <li className="py-1">Views: <strong>{image.views}</strong>
                    </li>
                </ul>
            </div>
            <div className="px-4 py-2">
                {tags.map((tag, index) => (
                    <span
                        className="inline-block bg-gray-200 text-gray-700 px-2 py-1 rounded-lg m-2"
                        key={index}>
                    #{tag}
                </span>
                ))}
            </div>
        </div>
    );
};

export default ImageCard;
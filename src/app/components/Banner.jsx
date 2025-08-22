import React from 'react';

function Banner() {
    return (
        <div className="relative w-full h-64 md:h-96">
            {/* Banner Image */}
            <img 
                src="https://i.ibb.co.com/4RJcBBQ9/colorful-yellow-panorama-banner-copy-260nw-1421290358.webp" 
                alt="Banner" 
                className="w-full h-full object-cover"
            />
            
            {/* Text Overlay - 40% width */}
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center pl-5 md:pl-16 space-y-3 w-2/5">
                <h1 className="text-black text-3xl md:text-5xl font-extrabold -opacity-40 p-3 rounded">
                    Fresh Groceries Delivered to Your Doorstep
                </h1>
                <p className="text-white text-lg md:text-2xl bg-black bg-opacity-30 p-2 rounded w-fit">
                    Quality products, fast delivery, and unbeatable convenience.
                </p>
            </div>
        </div>
    );
}

export default Banner;

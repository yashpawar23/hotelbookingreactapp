import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { POPULARCITIES } from '../constant';

const PopularDestinations = () => {
    const navigate = useNavigate();
    const [showAll, setShowAll] = useState(false);



    // Show only first 9 unless expanded
    const visibleCities = showAll ? POPULARCITIES : POPULARCITIES.slice(0, 9);

    return (
        <section className="py-20 px-6 bg-white">
            <div className="flex justify-center pb-6">
                <h2 className="text-4xl  text-[#18181B] font-playfair font-bold tracking-normal mb-8">Book Hotels at Popular Destinations</h2>
            </div>

            <div className="flex justify-center flex-wrap gap-6">
                {visibleCities.map((data) => (
                    <div
                        key={data.name}
                        onClick={() => navigate(`/city/${data.name}`)}
                        className="flex items-center bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer transition-all duration-300 w-[500px] h-[140px] border border-gray-200"
                    >
                        <div className="w-1/2 h-full overflow-hidden">
                            <img
                                src={data.image}
                                alt={data.alt}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="w-1/2 p-3">
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">{data.name}</h3>
                            <p className="text-sm text-gray-600 leading-snug">
                                Hotels, Budget Hotels, 3 Star Hotels, 4 Star Hotels, 5 Star Hotels
                            </p>
                        </div>
                    </div>
                ))}

            </div>

            {/* Toggle Button */}
            <div className="flex justify-center mt-8">
                <Button
                    type="primary"
                    onClick={() => setShowAll(!showAll)}
                    style={{
                        backgroundColor: '#18181B',
                        borderColor: '#FFFF',
                        padding: '0px 30px',
                        borderRadius: '25px',
                        fontWeight: "bold"
                    }}
                >
                    {showAll ? 'View Less' : 'View More'}
                </Button>
            </div>
        </section>
    );
};

export default PopularDestinations;

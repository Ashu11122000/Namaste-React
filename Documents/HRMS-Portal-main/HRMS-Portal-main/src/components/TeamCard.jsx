import React from 'react';

const TeamCard = ({ name, role, image }) => {
    return (
        <div className='bg-white rounded-xl shadow-md p-4 text-center'>
            <img src={image} alt={name} className='w-16 h-16 mx-auto rounded-full mb-2' />
            <h4 className="font-semibold">{name}</h4>
            <p className='text-sm text-gray-600'>{role}</p>
        </div>
    );
};

export default TeamCard;
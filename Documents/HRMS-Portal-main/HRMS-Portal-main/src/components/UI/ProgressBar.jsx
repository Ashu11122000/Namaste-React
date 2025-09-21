import React from 'react';

const ProgressBar = ({ percent, color = 'bg-yellow-400' }) => {
    return (
        <div className='w-full bg-gray-200 rounded-full h-3'>
            <div className= {`h-3 rounded-full ${color}`} style = {{width: `${percent}%`}}/>
        </div>
   );
};

export default ProgressBar;
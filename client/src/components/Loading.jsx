import React from 'react'

const Loading = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="relative flex items-center justify-center w-20 h-20">

                {/* Ping outer circle */}
                <div className="absolute w-16 h-16 bg-blue-300 opacity-75 rounded-full animate-ping"></div>

                {/* Spinning border loader */}
                <div className="absolute w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>

            </div>
        </div>
    )
}

export default Loading

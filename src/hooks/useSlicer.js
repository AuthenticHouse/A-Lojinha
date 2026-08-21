import { useState } from 'react'

export const useSlicer = () => {

    const [currentPosition, setCurrentPosition] = useState('mx-[0%]');

    const slicer = (position) => {
        switch (position) {
            case '1':
                setCurrentPosition('mx-[0%]');
                break;
            case '2':
                setCurrentPosition('mx-[-100%]');
                break;
            case '3':
                setCurrentPosition('mx-[-200%]');
                break;
            case '4':
                setCurrentPosition('mx-[-300%]');
                break;
        }
    }

    const statusButtons = (position) => {
        return (
            currentPosition === position
                ? 'w-[25px] h-[15px] rounded-full border-2 border-white opacity-80 bg-orange-500'
                : 'w-[15px] h-[15px] rounded-full border-2 border-white bg-gray-500 opacity-20 hover:opacity-80 hover:bg-orange-500'
        )
    }

    return {
        currentPosition,
        slicer,
        statusButtons
    }
}

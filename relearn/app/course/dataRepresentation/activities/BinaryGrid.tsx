"use client"

import { useState } from "react";

export default function BinaryGrid() {
     function Case() {
        const [noire, setNoire] = useState(false);

        return (
            <div
                onClick={() => setNoire(!noire)}
                className={`w-12 h-12 rounded-[3px] cursor-pointer ${
                    noire ? 'bg-[#33518e]' : 'bg-[#cbcdd0]'
                }`}
            />
        );
    }

    function CreateGrill(numL: number, numC: number)  {

        return (
            <div className="flex flex-col gap-1">
                {Array.from({ length: numL }, (_, index) => (
                    <div 
                        key={index}
                        className="w-full flex flex-row gap-1"
                    >
                        {Array.from({ length: numC }, (_, ind) => (
                            <Case key={ind}/>
                        ))}
                    </div>
                ))}
            </div>
        )
    }

    return(
        <div className="flex flex-col">
            {CreateGrill(8,8)}
        </div>
    );
}
"use client"

import Timeline from "./components/timeline/Timeline";

export default function DataRepresentation() {

   

    return(
        <div className="flex flex-1 flex-col items-center bg-white text-black  ">
            <h1 className="mt-10 mb-10 text-4xl ">Pour quelle raison le premier ordinateur a-t-il été construit ?</h1>
            <Timeline/>
        </div>
    );
}
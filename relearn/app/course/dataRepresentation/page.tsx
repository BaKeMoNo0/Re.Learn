"use client"

import BinaryGrid from "./activities/BinaryGrid";
import Timeline from "./components/timeline/Timeline";

export default function DataRepresentation() {

   

    return(
        <div className="flex flex-1 flex-col items-center bg-white text-black  ">
            <h1 className="mt-10 mb-10 text-4xl ">Pour qu'elle raison le premier ordinateur a t'il était construit ?</h1>
            <Timeline/>
        </div>
    );
}

import Link from "next/link";

export default function Course() {

    return (
        <div className="flex flex-col flex-1 items-center">
            <h1 className="font-bold text-4xl mt-5">Courses</h1>
            <div className="w-full mt-25 flex flex-1 flex-col items-center">
                <Link 
                    href="/course/dataRepresentation" 
                    className="rounded-md bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
                >
                    Data Representation
                </Link>
            </div>
        </div>
    );
}
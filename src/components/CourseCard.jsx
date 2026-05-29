import Botones from "./Botones";

export default function CourseCard({curso}){
    return(
        <div className="max-w-sm mx-auto mt-10">
            <div className="bg-white shadow-lg rounded-2xl p-5 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">{curso .titulo} </h2>
                    
                </div>
                <Botones/>
              

            </div>
        </div>
    )
}
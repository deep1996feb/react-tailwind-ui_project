import { MoveRight } from "lucide-react";
const RightCardContent = (props) => {
  console.log(props.color)
  return (
    <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
            <h2 className="bg-white text-xl font-semibold rounded-full h-8 w-8 flex justify-center items-center">{props.id+1}</h2>
            <div>
                <p className="text-shadow-2xs text-xl leading-relaxed text-white mb-3 font-sans">
                  Lorem ipsum dolor adipisicing elit amet consectetur adipisicing.</p>
                <div className="flex items-center justify-between w-full">
                    <button style={{backgroundColor:props.color}} className="font-medium px-4 py-2 rounded-full text-white">{props.tag}</button>
                    <button className="font-medium px-3 py-2 rounded-full text-white"><MoveRight size={20} /></button>
                </div>
            </div>

    </div>
  )
}

export default RightCardContent
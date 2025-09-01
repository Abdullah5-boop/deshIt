import React from 'react'
import Image from "next/image";
import img1 from "../../../../public/image.png";
export default function Credit() {
  return (
    <div>
        
            <div className="px-8 flex justify-center gap-8 opacity-100 rotate-0 mt-5 ">
     
                <Image
                    src={img1}
                    alt="Hero Banner"
                    width={1280}
                    height={456}
                    className="w-full max-w-[1280px] h-auto"
                />
            </div>
    </div>
  )
}

import React from 'react'
import Image from "next/image";
import img1 from "../../../../public/globe.svg";
import p2 from "../../../../public/p2.png"
import p3 from "../../../../public/p3.png"
import p4 from "../../../../public/p4.png"
import p5 from "../../../../public/p5.png"
import p6 from "../../../../public/p6.png"
import p7 from "../../../../public/p7.png"
export default function Company() {
    let imgArray = [p2, p3, p4, p5, p6, p7]

    return (
        <>
            <p className="font-inter font-medium text-[16px] leading-6 tracking-normal text-center mt-20 mb-7">
                Join 4,000+ companies already growing
            </p>

            <div className='flex  justify-around items-center'>
                <div className='w-full grid grid-cols-2 lg:grid-cols-6 gap-7 '>
                    {imgArray.map((img, index) => (
                        <Image
                            key={index}
                            src={img}
                            alt="Logo"
                            width={180}
                            height={48}
                            className="relative top-[2px] opacity-100 [transform:rotate(0deg)]"
                            priority
                        />
                    ))}
                </div>
            </div>
        </>




        //   <div className="border border-black p-4 m-4">
        //     <small>Lorem ipsum dolor sit amet consectetur adipisicing.</small>
        //     <div className="bg-red-400 grid grid-cols-6 gap-5">
        //       <div className="w-[1280px] bg-amber-200 border flex justify-center items-center mx-auto">
        //         {imgArray.map((img, index) => (
        //           <Image
        //             key={index}
        //             src={img}
        //             alt="Logo"
        //             width={170}
        //             height={48}
        //             className="relative top-[2px] opacity-100 [transform:rotate(0deg)]"
        //             priority
        //           />
        //         ))}
        //       </div>
        //     </div>
        //   </div>
    );

}

// import React from 'react';
// import Image from "next/image";
// import p8 from "../../../../public/p8.png"
// export default function Footer() {
//   return (
//     <div className="h-[496px] grid grid-cols-8 mt-20 mx-auto">
//       <div className="bg-[#53389E] col-span-4 col-start-2 border rounded-tl-2xl rounded-bl-2xl p-4 flex flex-col justify-center items-start px-20 h-[400px]">
//         <h1 className="font-inter font-semibold text-[36px] leading-[44px] tracking-[-0.02em] text-white">
//           Give us A Shot
//         </h1>
//         <p className="font-inter font-normal text-[20px] leading-[30px] tracking-normal text-white">
//           Join over 4,000+ startups already growing with Untitled.
//         </p>

//         <span className="flex flex-wrap mt-5 justify-center gap-2">
//           <button
//             type="button"
//             className="
// w-[128px] h-[48px] px-[20px] py-[12px] gap-[8px] 
//          border border-[1px] rounded-[8px]
//          opacity-100
//          flex items-center justify-center  bg-white "
//           >
//             Yellow
//           </button>
//           <button
//             type="button"
//             className=" bg-[#7F56D9] text-white
// w-[128px] h-[48px] px-[20px] py-[12px] gap-[8px] 
//          border border-[1px] rounded-[8px]
//          opacity-100
//          flex items-center justify-center
//             "
//           >
//             Yellow
//           </button>

//           {/* <button
//             type="button"
//             className="
//               w-[100px] sm:w-[140px] md:w-[160px] 
//               h-[45px] sm:h-[55px] md:h-[60px]
//               px-3 sm:px-6 py-2 sm:py-3
//               border border-gray-200 rounded-lg
//               text-white text-[14px] sm:text-[18px] leading-[20px] sm:leading-[28px]
//               font-inter font-semibold
//               bg-[#7F56D9]
//               focus:outline-none dark:focus:ring-yellow-900
//             "
//           >
//             Yellow
//           </button> */}
//         </span>
//       </div>

//       <div className="bg-amber-400 col-span-2 rounded-tr-2xl rounded-br-2xl h-[400px]">
//         <Image
//                            src={p8}
//                            alt="Hero Banner"
//                            width={1280}
//                            height={456}
//                            className="w-full max-w-[1280px] h-auto"
//                        />
//       </div>
//     </div>
//   );
// }
import Image from 'next/image';
import p8 from "../../../../public/p8.png" // replace with actual path

export default function Footer() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-8 mt-20 mx-auto mb-15 ">
      {/* Left Section */}
      <div className="bg-[#53389E] md:col-span-4 md:col-start-2 border rounded-tl-2xl rounded-bl-2xl p-6 md:p-10 flex flex-col justify-center items-start h-auto md:h-[400px]">
        <h1 className="font-inter font-semibold text-3xl sm:text-4xl md:text-[36px] leading-snug sm:leading-[44px] tracking-[-0.02em] text-white mb-4">
          Give us A Shot
        </h1>
        <p className="font-inter font-normal text-base sm:text-lg md:text-[20px] leading-relaxed sm:leading-7 md:leading-[30px] text-white mb-6">
          Join over 4,000+ startups already growing with Untitled.
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-3">
          <button
            type="button"
            className="
              w-[128px] sm:w-[140px] md:w-[160px] 
              h-[48px] sm:h-[52px] md:h-[60px]
              px-5 py-3
              border border-[1px] rounded-lg
              flex items-center justify-center
              bg-white text-[#344054] font-semibold
            "
          >
            Yellow
          </button>

          <button
            type="button"
            className="
              w-[128px] sm:w-[140px] md:w-[160px] 
              h-[48px] sm:h-[52px] md:h-[60px]
              px-5 py-3
              border border-[1px] rounded-lg
              flex items-center justify-center
              bg-[#7F56D9] text-white font-semibold
            "
          >
            Yellow
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="bg-amber-400 md:col-span-2 rounded-tr-2xl rounded-br-2xl h-[200px] sm:h-[300px] md:h-[400px] relative">
        <Image
          src={p8}
          alt="Hero Banner"
          fill
          className="object-cover rounded-tr-2xl rounded-br-2xl"
        />
      </div>
    </div>
  );
}

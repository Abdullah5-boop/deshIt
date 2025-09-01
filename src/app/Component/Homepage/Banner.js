import React from "react";
import Image from "next/image";
import img1 from "../../../../public/image.png";
import v1 from "../../../../public/v1.png"

export default function Banner() {
  return (
    <div className="text-white tex-start flex flex-col items-center justify-center space-y-3 mt-10 lg:mt-20 w-[90vw] max-w-[1216px]  md:h-[378px] mx-auto opacity-100  lg:text-center">
      <div className="w-full lg:w-[40vw] max-w-[1216px] h-[250px] md:h-[378px]  opacity-100">
        {/* Small text above */}
        <small className="font-inter font-semibold text-[14px] md:text-[13px] leading-[20px] md:leading-[24px] tracking-[0em] text-center">
          Super. Simple. Banking.
        </small>

        {/* Main heading */}
        <h1 className="mt-3 mb-3 font-inter font-semibold text-[32px] md:text-[72px] leading-[40px] md:leading-[90px] tracking-[-0.02em]">
          Banking technology that has your back.
        </h1>

        {/* Small text below */}
        <small className="font-inter font-semibold text-[14px] md:text-[16px] leading-[20px] md:leading-[24px] tracking-[0em] text-center">
          Simple, transparent banking. No hidden fees and free overdrafts.
        </small>
        {/* <span className="flex mt-5 justify-center">
                    <button
                        type="button"
                        className="
      w-[122px] h-[60px] px-[28px] py-[16px]
      border border-gray-200 rounded-lg
      text-[#344054] text-[18px] leading-[28px] font-inter font-semibold tracking-[0em]
      bg-white opacity-100 rotate-0
      focus:outline-none me-2 mb-2
      dark:focus:ring-yellow-900
    "
                    >
                        Yellow
                    </button>

                    <button
                        type="button"
                        className="
      w-[122px] h-[60px] px-[28px] py-[16px]
      border border-gray-200 rounded-lg
      text-white text-[18px] leading-[28px] font-inter font-semibold tracking-[0em]
      bg-[#7F56D9] opacity-100 rotate-0
      focus:outline-none me-2 mb-2
      dark:focus:ring-yellow-900
    "
                    >
                        Yellow
                    </button>
                </span> */}
        <span className="flex flex-wrap mt-5 justify-center gap-2">
          <button
            type="button"
            className="
      w-[100px] sm:w-[140px] md:w-[160px] h-[45px] sm:h-[55px] md:h-[60px]
      px-3 sm:px-6 py-2 sm:py-3
      border border-gray-200 rounded-lg
      text-[#344054] text-[14px] sm:text-[18px] leading-[20px] sm:leading-[28px]
      font-inter font-semibold
      bg-white
      focus:outline-none
      dark:focus:ring-yellow-900 flex justify-center items-center
    "
          >
            <Image
              src={v1}
              alt="Hero Banner"
             height={24}
             width={24}
              className="object-cover rounded-tr-2xl rounded-br-2xl mr-2 "
            />
            Demo
          </button>

          <button
            type="button"
            className="
      w-[100px] sm:w-[140px] md:w-[160px] h-[45px] sm:h-[55px] md:h-[60px]
      px-3 sm:px-6 py-2 sm:py-3
      border border-gray-200 rounded-lg
      text-white text-[14px] sm:text-[18px] leading-[20px] sm:leading-[28px]
      font-inter font-semibold
      bg-[#7F56D9]
      focus:outline-none
      dark:focus:ring-yellow-900
    "
          >
            Sign up
          </button>
        </span>


      </div>


    </div>
  );
}

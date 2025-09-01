import Image from "next/image";
import Nav from "./Component/Homepage/Nav";
import Banner from "./Component/Homepage/Banner";
import Credit from "./Component/Homepage/Credit";
import Company from "./Component/Pages/Company";
import Footer from "./Component/Pages/Footer";

export default function Home() {
  return (
    <div>
      <div className="bg-[#4d328d] h-[55vh] lg:h-[110vh] flex flex-col justify-end lg:justify-between">
        <Nav></Nav>
        <Banner></Banner>
        <Credit></Credit>
      </div>
      <div className="w-full max-w-[1280px] h-fit lg:h-[104]  mx-auto px-2 sm:px-4">
        <Company></Company>
      </div>
      <Footer></Footer>
    </div>
  );
}

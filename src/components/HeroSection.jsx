import React, { useState, useEffect } from 'react'
import heroimage from "../assets/heroimage.webp"

const HeroSection = () => {

  const images = [
    "https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/UNREC/PC/78269._CB785061629_.jpg",
    "https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/October/Home_essentials_rec_7th_dec_3000X1200_1._CB776442582_.jpg",
    "https://images-eu.ssl-images-amazon.com/images/G/31/img23/shrey/pc/march/Live_PC_Hero_Lifestyle_3000x1200-trimmer._CB784818353_.jpg",
    "https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/UNREC/PC/78270._CB785061629_.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full relative overflow-x-hidden overflow-y-hidden">

      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt=""
          className={`w-full transition-opacity duration-1000 
          ${index === currentIndex ? "opacity-100" : "opacity-0 absolute top-0 left-0"}`}
        />
      ))}

      <div className="absolute bottom-40 translate-y-1/2 w-full px-10 z-10">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

    <div className="bg-white h-94 w-full rounded-xl flex flex-col justify-evenly shadow-lg">
      <h1 className='text-xl p-1 px-5 font-bold'>Continue shopping deals</h1>
      <div className="sm-cards flex justify-center gap-5 p-5 flex-wrap">
        <div className='w-30 h-30 flex items-center justify-center'>
        <img className='h-full w-full flex items-center object-contain' src="https://m.media-amazon.com/images/I/71icSLlBIvL._AC_SY145_.jpg" alt="" />
        {/* <a href=""><h6 className='text-[12px]'>Refrigerators</h6></a> */}
        </div>

       <div className='w-30 h-30 flex items-center justify-center'>
        <img className='h-full w-full flex items-center object-contain' src="https://m.media-amazon.com/images/I/71+T2spJm2L._AC_SY145_.jpg" alt="" />
        {/* <a href=""><h6 className='text-[12px]'>Refrigerators</h6></a> */}
        </div>
          
          <div className='w-30 h-30 flex items-center justify-center'>
        <img className='h-full w-full flex items-center object-contain' src="https://m.media-amazon.com/images/I/51fAwMX4oBL._AC_SY145_.jpg" alt="" />
        {/* <a href=""><h6 className='text-[12px]'>Refrigerators</h6></a> */}
        </div>

        <div className='w-30 h-30 flex items-center justify-center'>
        <img className='h-full w-full flex items-center object-contain' src="https://m.media-amazon.com/images/I/71hqN2VfoqL._AC_SY145_.jpg" alt="" />
        {/* <a href=""><h6 className='text-[12px]'>Refrigerators</h6></a> */}
        </div>
      </div>
      <a className='pl-5 text-sm text-blue-600 hover:underline mb-2' href="">See more deals</a>
    </div>   

    <div className="bg-white h-94 w-full rounded-xl shadow-lg flex flex-col justify-evenly">
      <h1 className='text-xl p-1 px-5 font-bold'>Appliaces for your home | upto 55% off</h1>
      <div className="sm-cards flex justify-center gap-5 p-5 flex-wrap">
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08345R1ZW._SY116_CB667322346_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Refrigerators</h6></a>
        </div>

        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Air conditioners</h6></a>
        </div>
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B07G5J5FYP._SY116_CB667322346_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Microwaves</h6></a>
        </div>
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/186x116---wm._SY116_CB667322346_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Washing machines</h6></a>
        </div>
      </div>
      <a className='pl-5 text-sm text-blue-600 hover:underline mb-2' href="">See more</a>
    </div>

    <div className="bg-white h-94 w-full rounded-xl flex flex-col justify-evenly shadow-lg">
      <h1 className='text-xl p-4 px-5 font-bold'>Revamp your home in style</h1>
      <div className="sm-cards flex justify-center gap-5 p-5 flex-wrap">
        <div >
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_furnishings_2._SY116_CB555624324_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Cover,bedsheets & more</h6></a>
        </div>

        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_decor_1._SY116_CB555624324_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Figurines,vases & more</h6></a>
        </div>
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_storage_1._SY116_CB555624324_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Home storage</h6></a>
        </div>
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_lighting_2._SY116_CB555624324_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Lighting solutions</h6></a>
        </div>
      </div>
      <a className='pl-5 text-sm text-blue-600 hover:underline mb-2' href="">See more</a>
    </div>

    <div className="bg-white h-94 w-full rounded-xl flex flex-col justify-evenly shadow-lg">
      <h1 className='text-xl p-1 px-5 font-bold'>Starting ₹49 | Deals on home essentials</h1>
      <div className="sm-cards flex justify-center gap-5 p-5 flex-wrap">
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wipes_low_res_V1._SY116_CB549138744_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Cleaning supplies</h6></a>
        </div>

        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Shower_heads_low_res_V1._SY116_CB549138744_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Bathroom accessories</h6></a>
        </div>
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Tools_low_res_V1._SY116_CB549138744_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Home tools</h6></a>
        </div>
        <div>
        <img className='h-22' src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wallpapers_low_res_V1._SY116_CB549138744_.jpg" alt="" />
        <a href=""><h6 className='text-[12px]'>Wallpapers</h6></a>
        </div>
      </div>
      <a className='pl-5 text-sm text-blue-600 hover:underline mb-2' href="">Explore all</a>
    </div>

  </div>
</div>

    </div>
  )
}

export default HeroSection
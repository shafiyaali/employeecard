export default function Home() {
  return (
      <>
      <div>
      <div className="bg-gray-600 h-screen flex flex-col justify-center items-center font-sans">
            <div className="w-2/3 h-fit bg-white rounded-xl"> 
                  <div className="bg-gray-200 px-6 py-3 rounded-t-xl text-sm text-gray-600">Employee report card</div>
                  <div className="flex justify-between px-6 py-4 text-sm border-b border-b-gray-300">
                        <button className="uppercase bg-amber-600 text-amber-100 rounded-2xl px-3 py-0.5">under review </button>
                        <p className="font-bold  ">Oct 20, 1996</p>
                  </div>
                  <div className="px-6 py-4">
                        <div className=" bg-gray-200 px-4 py-3 rounded-xl text-sm font-bold">He is a good employee to rely on.</div>
                  </div>
                  <div className="bg-gray-200 rounded-b-xl px-6  py-3">
                        <h4 className="uppercase text-gray-500 font-bold text-sm ">Employee</h4>
                        <div className="flex mt-2 items-center">
                              <div className="bg-indigo-800 w-8 h-8 rounded-4xl flex justify-center items-center text-gray-200 text-xs font-extrabold">TA</div>
                              <div className=" ml-4 flex flex-col justify-between">
                                    <div className=" font-black ">Thanveer Ahmed</div>
                                    <div className="text-xs text-gray-400 font-bold">Network Engineer</div>
                              </div>
                        </div>

                  </div>
                        
                  
            </div>
            <div className="mt-10 text-xs text-gray-400"><p>Made with 💖 by Shafiya © 2026</p></div>

             </div>
     </div>
      </>
);
}

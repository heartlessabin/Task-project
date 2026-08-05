function Home() {
    const backgroundUrl = encodeURI('/Banner Image.png')

    return (
        <section
            className="bg-cover bg-center min-h-screen flex items-center"
            style={{ backgroundImage: `url(${backgroundUrl})` }}
        >
            <div className="container mx-auto px-6">
                <div className=" p-10 rounded-xl text-white">
                    <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
                        The Art of Stunning <br /> Interior Design
                    </h1>
                    <p className="mt-6 text-lg text-white/80 w-2/4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <div className="flex gap-4 mt-6">
                        <button className="border border-[#FC6E16] rounded-4xl p-1 px-6 text-[15px] bg-[#FC6E16] text-white">
                            Book Now
                        </button>

                        <button className="border border-[#007BC9] rounded-4xl p-1 px-6 text-[15px] bg-[#007BC9] text-white">
                            Get Quote
                        </button>

                    </div>
                </div>
                <div className="pb-10 ">
                    <div className="flex gap-4 justify-end">
                        <div className="bg-black/50 p-5 rounded-xl text-white w-[25%]">
                            <h1 className="text-[20px] ">
                                The Art of  <br />  Stunning Interior  <br />  Design
                            </h1>
                            <p className="text-[12px]">
                                Lorem ipsum dolor sit amet, consectetur  <br />  adipiscing elit. Sed do eiusmod tempor incididunt <br />  ut labore et dolore magna aliqua. Ut  <br /> enim ad minim veniam, quis nostrud  <br />  exercitation ullamco laboris nisi ut <br />  aliquip ex ea commodo consequat.
                            </p>
                            <div className="flex gap-4 mt-6">
                                <button className="border border-[#FC6E16] rounded-4xl p-1 px-2 text-[12px] bg-[#FC6E16] text-white">
                                    Book Now
                                </button>

                                <button className="border border-[#007BC9] rounded-4xl p-1 px-2 text-[12px] bg-[#007BC9] text-white">
                                    Get Quote
                                </button>

                            </div>
                        </div>
                        <div>
                            <img src="/Banner image 2.png" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Home;
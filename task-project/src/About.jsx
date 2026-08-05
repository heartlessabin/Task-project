
function About() {
    return (
        <>
            <section className="py-[50px]">
                <div className="container mx-auto">
                    <div className="mx-17">
                        <div className="flex flex-col justify-between gap-8">
                            <div className="flex items-center gap-6">
                                <span className="text-blue-500 border border-gray-300 bg-gray-300 rounded-4xl p-1 px-6">
                                    .AboutUs
                                </span>
                                <span className="h-25 w-px bg-black"></span>
                                <div className="pl-8">
                                    <h1 className="text-blue-500 text-3xl font-bold">
                                        Who We are?
                                    </h1>
                                    <p className=" mt-1 ">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut<br /> enim ad minim veniam, quis nostrud exercitation ullamco.
                                    </p>
                                </div>
                            </div>

                        </div>
                        <div className="pt-8 flex gap-6">
                            <img src="/Who we are.png" className="w-[600px] h-auto" />
                            <span>
                            <p className="text-[15px] text-justify leading-8">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>   
                            <div className="mt-4">
                                <button className="border border-[#FC6E16] rounded-4xl p-2 px-8 text-[12px] bg-[#FC6E16] text-white">
                                    Read More
                                </button>
                            </div>                  
                            </span>  
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default About
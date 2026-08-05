
function Services() {

    const backgroundUrl = encodeURI('/Plumbing img.png')

    return (
        <>
            <section className="py-[50px] bg-sky-100 mb-20">
                <div className="container mx-auto">
                    <div className="mx-20">

                        <div className="flex items-center gap-6">
                            <span className="text-blue-500 border border-gray-300 bg-gray-300 rounded-4xl p-1 px-6">
                                .All-in-oneServices
                            </span>
                            <span className="h-25 w-px bg-gray-500"></span>
                            <div className="pl-5">
                                <h1 className="text-blue-600 text-3xl font-bold">
                                    Complete Interior Solutions
                                </h1>
                                <p className=" mt-1 ">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut<br /> enim ad minim veniam, quis nostrud exercitation ullamco
                                </p>
                            </div>
                            <div className="flex-1 flex justify-end">
                                <img src="Arrow.png" alt="Arrow" className="w-20 " />
                            </div>
                        </div>
                        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div style={{ backgroundImage: `url(${backgroundUrl})` }} className="h-[350px] rounded-2xl bg-cover bg-center">
                                <div className="bg-black/50 h-full w-full p-6">
                                    <h1 className="text-orange-500">
                                        Lorem ipusm dolor sit amet, consectetur adipiscing
                                    </h1>
                                    <ul className="text-white pt-4 leading-6">
                                        <li>
                                            Lorem ipusm dolor NunDolors
                                        </li>
                                        <li>
                                            Lorem ipusm dolor NunDolors
                                        </li>
                                        <li>
                                            Lorem ipusm dolor NunDolors
                                        </li>
                                        <li>
                                            Lorem ipusm dolor NunDolors
                                        </li>
                                        <li>
                                            Lorem ipusm dolor NunDolors
                                        </li>
                                        <li>
                                            Lorem ipusm dolor NunDolors
                                        </li>
                                    </ul>
                                    <div className="mt-6">
                                        <button className="border border-[#FC6E16] rounded-4xl p-2 px-6 text-[15px] bg-[#FC6E16] text-white">
                                            Get Quote
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-center">
                                    <span className="text-blue-600 text-[25px] font-bold">Plumbing</span>
                                </div>
                            </div>
                            <div>
                                <img src="Electrical img.png" alt="Electrical" className="h-[350px] rounded-2xl " />
                                <div className="flex justify-center">
                                    <span className=" text-[25px] font-bold">Electrical</span>
                                </div>
                            </div>
                            <div>
                                <img src="False Ceiling.png" alt="False Ceiling" className="h-[350px] rounded-2xl" />
                                <div className="flex justify-center">
                                    <span className=" text-[25px] font-bold">False Ceiling</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}
export default Services
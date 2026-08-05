function Latest() {

    const details = [
        {
            image: "Blog img 1.png"
        },
        {
            image: "Blog img 2.png"
        },
        {
            image: "Blog img 3.png"
        }
    ]

    return (
        <>
            <section className=" bg-sky-100 mt-20 pb-10">
                <span className="text-blue-600 text-2xl font-bold pl-[130px]">Office Room</span>
                <div className="container mx-auto">
                    <div className="mx-20">
                        <div className="flex items-center gap-6">
                            <span className="text-blue-500 border border-gray-300 bg-gray-300 rounded-4xl p-1 px-6">
                                .OurBlog
                            </span>
                            <span className="h-20 w-px bg-gray-500"></span>
                            <div className="pl-5">
                                <h1 className="text-blue-600 text-3xl font-bold">
                                    Latest Update
                                </h1>
                                <p className=" mt-1 ">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut<br /> enim ad minim veniam, quis nostrud exercitation ullamco
                                </p>
                            </div>
                            <div className="flex-1 flex justify-end">
                                <img src="Arrow.png" alt="Arrow" className="w-20 " />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-10">
                            {details.map((detail, index) => (
                                <div>
                                    <div className="relative overflow-hidden ">
                                        <img src={detail.image} className="w-full rounded-3xl h-auto" />
                                        <div className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-2 text-sm font-semibold text-slate-800 shadow-lg">
                                            16<br/> March
                                        </div>
                                    </div>
                                    <div className="p-6 bg-white">
                                        <h3 className="text-blue-500 text-[20px] font-bold">Lorem ipsum dolor sit</h3>
                                        <p>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                        </p>
                                        <div className="mt-4">
                                            <button className="border border-[#FC6E16] rounded-4xl p-2 px-8 text-[12px] bg-[#FC6E16] text-white">
                                                View More
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Latest;
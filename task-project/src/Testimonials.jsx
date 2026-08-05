function Testimonials() {
    return (
        <>
            <section className="py-10">
                <div className="container mx-auto">
                    <div className="mx-30">
                        <div className="flex flex-col justify-between gap-8">
                            <div className="flex items-center gap-6">
                                <span className="text-blue-500 border border-gray-300 bg-gray-300 rounded-4xl p-1 px-6">
                                    .Testimonials
                                </span>
                                <span className="h-20 w-px bg-gray-500"></span>
                                <div className="pl-5">
                                    <h1 className="text-blue-500 text-3xl font-bold">
                                        What Our Client Says
                                    </h1>
                                    <p className=" mt-1 ">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut<br /> enim ad minim veniam.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
                            {[
                                {
                                    image: 'Testimonials 1.png',
                                },
                                {
                                    image: 'Testimonials 2.png',
                                },
                                {
                                    image: 'Testimonials 3.png',
                                },
                            ].map((item, index) => (
                                <div key={index} className="relative rounded-[30px] rounded-tr-[60px] rounded-bl-[60px] bg-sky-100 shadow-2xl p-8 pb-20 ">
                                    <div className="text-slate-700">
                                        <h1 className="text-orange-500 text-2xl font-semibold mb-3">Lorem ipsum dolor sit</h1>
                                        <p className="leading-7 text-slate-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt. </p>
                                    </div>
                                    <div className="absolute bottom-0 left-1/2">
                                        <img src={item.image} className="w-20" />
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
export default Testimonials;
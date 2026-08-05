
function About() {

    const backgroundUrl = encodeURI('/Book now Banner.png')
    return (
        <>
            <section className="bg-cover bg-center min-h-screen flex items-center py-10"
                style={{ backgroundImage: `url(${backgroundUrl})` }}>
                <div className="container mx-auto px-6">
                    <div className="mx-14">
                        <div className="flex flex-col lg:flex-row items-center gap-8">
                            <div className="flex-1">
                                <span>
                                <h3 className="text-5xl font-bold text-white pb-4">
                                    Where Spaces Inspire, and
                                </h3>
                                <h3 className="text-5xl font-bold text-[#FC6E16]">
                                    Design Comes Alive
                                </h3>
                                <p className="text-white text-[14px] leading-6 py-4 max-w-xl">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

                                </p>
                                </span>
                                <button className="border border-[#FC6E16] rounded-4xl p-1 px-10 text-[15px] bg-[#FC6E16] text-white">
                                    Book Now
                                </button>
                            </div>
                            <div className="flex-1">
                                <img src="/Where Space - Book now img.png" className="w-full " alt="Book now" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default About

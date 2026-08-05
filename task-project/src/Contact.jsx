function Contact() {

    const backgroundUrl = encodeURI('/FOT bnr.png')
    return (
        <>
            <section style={{ backgroundImage: `url(${backgroundUrl})` }} className="py-20">
                <div className="container mx-auto">
                    <div className="mx-30">
                        <div className="flex justify-center">
                            <div className="text-center">
                                <img src="/Fot logo.png" className="w-40 mx-auto mb-6" />
                                <p className="text-white mx-auto">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                                    enim ad minim veniam, quis nostrud exercitation ullamco
                                </p>
                                <hr className="mx-auto mt-6 border-[2px] border-white border-0 opacity-80 w-[780px]" />

                                <div className="py-5">
                                    <nav>
                                        <ul className="flex justify-center gap-10 text-white">
                                            <li className="text-[16px]">Home</li>
                                            <li className="text-[16px]">About Us</li>
                                            <li className="text-[16px]">Modular Solutions</li>
                                            <li className="text-[16px]">Services</li>
                                            <li className="text-[16px]">Wall Concepts</li>
                                            <li className="text-[16px]">Contact Us</li>
                                        </ul>
                                    </nav>
                                </div>
                                <div className="bg-white p-3 rounded-full flex flex-col items-center">
                                    <div className="flex flex-wrap items-center gap-3 mb-3">
                                        <h3 className="text-orange-500 text-[16px]">Mobile Number:</h3>
                                        <h3 className="text-black text-[16px] pr-8">2345678910</h3>
                                        <span className="h-8 w-[2px] bg-red-300 "></span>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h3 className="text-orange-500 text-[16px] pl-8">Follow Us:</h3>
                                            <img src="Insta.png" className="w-[20px]" />
                                            <img src="Youtube.png" className="w-[20px]" />
                                            <img src="Fb.png" className="w-[20px]" />
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap">
                                        <h3 className="text-orange-500 text-[16px]">Address:</h3>
                                        <h3 className="text-black text-[16px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore . </h3>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Contact;
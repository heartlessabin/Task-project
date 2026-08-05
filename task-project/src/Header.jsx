
function Header() {

    return (
        <>
            <header>
                <div className="container mx-auto">
                    <div className="flex justify-between items-center mx-20">
                        <div>
                            <img src="Logo 01.png" className="w-[100px] h-auto" />
                        </div>
                        <div>
                            <nav>
                                <ul className="flex gap-10">
                                    <li className="text-[14px]">Home</li>
                                    <li className="text-[14px]">About Us</li>
                                    <li className="text-[14px]">Modular Solutions</li>
                                    <li className="text-[14px]">Services</li>
                                    <li className="text-[14px]">Wall Concepts</li>
                                    <li className="text-[14px]">Contact Us</li>
                                </ul>
                            </nav>
                        </div>
                        <div>
                            <button className="border border-[#FC6E16] rounded-4xl p-1 px-6 text-[15px] bg-[#FC6E16] text-white">
                                Get Quote
                            </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
export default Header;
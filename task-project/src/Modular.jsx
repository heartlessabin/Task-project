
function Modular() {

    const details = [
        {
            number: "01",
            title: "Modular Kitchen Interior Design",
        },
        {
            number: "02",
            title: "Modular Wardrobe Interior Design",
        },
        {
            number: "03",
            title: " TV Units Interior Designs",
        },
        {
            number: "04",
            title: "Storage Space Interior Design",
        },
        {
            number: "05",
            title: "Study & Dresser Interior Design",
        }
    ]

    return (
        <>
            <section className="py-[50px]">
                <div className="container mx-auto">
                    <div className="mx-20">
                        <div className="flex flex-col justify-between gap-8">
                            <div className="flex items-center gap-10">
                                <span className="text-blue-500 border border-gray-300 bg-gray-300 rounded-4xl p-1 px-6">
                                    .OurServices
                                </span>

                                <div className="pl-10">
                                    <h1 className="text-blue-500 text-3xl font-bold">
                                        Modular Solutions
                                    </h1>
                                    <p className=" mt-1 ">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut<br /> enim ad minim veniam, quis nostrud exercitation ullamco.
                                    </p>
                                </div>
                            </div>

                        </div>
                        <div className="pt-8 flex gap-6">
                            <img src="/Who we are.png" className="w-[600px] h-auto" />
                            <div className="flex-1">
                                <ul>
                                    {details.map((detail, index) => (
                                        <li key={index} className="flex items-center justify-between gap-4 p-4 bg-white border-t-[2px] border-red-300  ">
                                            <span className=" text-lg">{detail.number}.</span>
                                            <div className="flex-1 ml-4">
                                                <p className="text-lg font-semibold">{detail.title}</p>
                                                <p className="text-sm text-gray-500 mt-1">4 options</p>
                                            </div>
                                            <img src="/Arrow 2.png" className="h-5 w-5" alt="Arrow" />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Modular;
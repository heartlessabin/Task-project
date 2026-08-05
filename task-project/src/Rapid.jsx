function Rapid() {

    const backgroundUrl = encodeURI('/Why Choose Rapid banner.png')

    const details =[
        {
            title: '1000+',
            description: 'Delivered Homes'
        },
        {
            title: '10+',
            description: 'Experience'
        },
        {
            title: '1100+',
            description: 'Number of Projects'
        },
        {
            title: '1060+',
            description: 'Happy Clients'
        },
        {
            title: '20+',
            description: 'New Projects'
        }
    ]
    return (
        <>
            <section style={{ backgroundImage: `url(${backgroundUrl})` }} className="mb-20">
                <div className="container mx-auto">
                    <div className="mx-18">
                        <div className="p-10">
                            <div className="flex flex-wrap items-center gap-3">
                                <h3 className="text-orange-500 text-[35px]">Why Choose</h3>
                                <h3 className="text-white text-[35px]">Rapid Adobe?</h3>
                            </div>
                            <p className="text-white">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor <br />incididunt ut labore et dolore magna aliqua.
                            </p>
                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-10">
                                {details.map((detail, index) => (
                                <div key={index} className="border border-[#FC6E16] rounded-full p-12 text-center">
                                    <p className="text-orange-500 text-[20px] font-bold">{detail.title}</p>
                                    <p className="text-white text-[16px]">{detail.description}</p>
                                </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Rapid;
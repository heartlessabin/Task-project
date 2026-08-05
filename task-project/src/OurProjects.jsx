function OurProjects() {
    return (
        <>
            <section className="pb-20">
                <div className="container mx-auto">
                    <div className="mx-30">
                        <div className="flex flex-col justify-between gap-8">
                            <div className="flex items-center gap-6">
                                <span className="text-blue-500 border border-gray-300 bg-gray-300 rounded-4xl p-1 px-6">
                                    .OurProjects
                                </span>
                                <span className="h-20 w-px bg-gray-500"></span>
                                <div className="pl-5">
                                    <h1 className="text-blue-500 text-3xl font-bold">
                                        Our Recent Projects
                                    </h1>
                                    <p className=" mt-1 ">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do <br />eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut<br /> enim ad minim veniam, quis nostrud exercitation ullamco
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 pt-10 w-full">
                        {[
                            { title: 'Bed Room', image: 'Bed Room.png' },
                            { title: 'Living Room', image: 'Living Room.png' },
                            { title: 'Office Room', image: 'Office Room.png' },
                            { title: 'Dining Room Interior', image: 'Dining Room Interior.png' },
                            { title: 'False Ceiling', image: 'False Ceiling.png' },
                        ].map((project, index) => {
                            const offsetClasses = ['-translate-y-4', 'translate-y-6', '-translate-y-2', 'translate-y-4', '-translate-y-6'];
                            return (
                                <div key={index} className={`rounded-[30px] overflow-hidden transform ${offsetClasses[index]} bg-white`}>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-[500px] object-cover rounded-3xl"
                                    />
                                    <div className="p-1">
                                        <span className="text-blue-500 font-bold text-[20px] block">
                                            {project.title}
                                        </span>
                                       <span className=" text-[16px] ">
                                            Lorem ipsum dolor
                                        </span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}
export default OurProjects;
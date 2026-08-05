function Message() {

    const backgroundUrl = encodeURI('/Message Here banner.png')

    return (
        <>
            <section style={{ backgroundImage: `url(${backgroundUrl})` }} className="py-10">
                <div className="container mx-auto">
                    <div className="mx-20">
                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <h3 className="text-orange-500 text-[35px]">Message</h3>
                                <h3 className="text-white text-[35px]">Here</h3>
                            </div>
                            <p className="text-white w-2/4">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                            <div className="pt-6">
                                <form className="flex flex-wrap gap-4 items-end">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        className="min-w-[180px] flex-1 bg-sky-200 rounded px-4 py-3"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="min-w-[220px] flex-1 bg-sky-200 rounded px-4 py-3"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Message"
                                        className="min-w-[260px] flex-1 bg-sky-200 rounded px-4 py-3"
                                    />
                                     <button className="border border-[#FC6E16] rounded-4xl p-3 px-14 text-[15px] bg-[#FC6E16] text-white">
                                    Submit
                                </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Message;
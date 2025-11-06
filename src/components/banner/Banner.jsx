const Banner = ({ status }) => {

    const pendingData = status.filter(element => element.status == "Pending");

    const submittedData = status.filter(element => element.status == "Submitted");

    const reviewedData = status.filter(element => element.status == "Reviewed");

    return (
        <div className="grid grid-cols-3 gap-5 my-14 items-center container mx-auto text-white">
            <div className="h-[210px] rounded-xl flex flex-col justify-center items-center bg-gray-600"><h3 className="text-3xl font-bold">Pending
            </h3><p className="font-semibold text-2xl">{pendingData.length}</p></div>
            <div className="h-[210px] rounded-xl flex flex-col justify-center items-center bg-purple-500"><h3 className="text-3xl font-bold">Submitted
            </h3><p className="font-semibold text-2xl">{submittedData.length}</p></div>
            <div className="h-[210px] rounded-xl flex flex-col justify-center items-center bg-teal-500"><h3 className="text-3xl font-bold">Reviewed
            </h3><p className="font-semibold text-2xl">{reviewedData.length}</p></div>
        </div>
    );
};

export default Banner;
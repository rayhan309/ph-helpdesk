const Cards = ({ data }) => {
    
    const { userImg, requestedBy, subject, description, status
        , priority
    } = data

    const handler = () => {
        console.log('clicked')
    }

    return (
        <>


            <div onClick={handler} className="bg-slate-100 rounded-xl shadow-xl py-3 px-2">
                <div>
                    <img className="w-[60px] h-[60px] rounded-full" src={userImg} alt={requestedBy} title={requestedBy} />
                    <h2 className="text-md font-semibold">{requestedBy}</h2>
                </div>

                <div className="flex justify-between">
                    <p className="text-2xl font-bold">{subject}</p>
                    <div>
                        <span className={`btn-2 ${priority == 'High' 
                            ? 'text-red-500 bg-red-300' 
                            : priority == 'Medium' 
                            ? 'text-yellow-500 bg-yellow-200' 
                            : 'text-green-500 bg-green-200'}`}>{priority}</span>
                        <span className={`btn-2 ${status == 'Pending' 
                            ? 'text-red-500 bg-red-300' 
                            : status == 'Submitted' 
                            ? 'text-yellow-500 bg-yellow-200' 
                            : 'text-green-500 bg-green-200'}`}>{status}</span>
                    </div>
                </div>
                <p className="text-[17px] text-slate-700">{description}</p>
            </div> 
        </>
    );
};

export default Cards;
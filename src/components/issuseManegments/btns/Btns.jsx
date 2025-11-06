const Btns = ({toggling, setToggling}) => {

    const btns = ["All", "Pending", "Submitted", "Reviewed"]

    return (
        <div className='mt-5 mb-9 text-right container mx-auto'>
            {
                btns.map((btn, index) => <button key={index} onClick={() => setToggling(btn)} className={`btns ${btn == "Submitted" && 'border-l-2 border-purple-300'} ${btn == "All" && 'rounded-l-lg border-r-2 border-purple-300'} ${btn == "Reviewed" && 'rounded-r-lg border-l-2 border-purple-300'} ${toggling == btn && '!bg-purple-500 !text-white'}`}>{btn}</button>)
            }


            {/* <button onClick={() => setToggling("All")} className={`btns rounded-l-md border-r-2 border-purple-300 ${toggling == "All" && '!bg-purple-500 !text-white'}`}>All</button>
            <button onClick={() => setToggling("Padding")} className={`btns border-r-2 border-purple-300 ${toggling == "Padding" && '!bg-purple-500 !text-white'}`}>Padding</button>
            <button onClick={() => setToggling("Submitted")} className={`btns border-r-2 border-purple-300 ${toggling == "Submitted" && '!bg-purple-600 !text-white'}`}>Submitted</button>
            <button onClick={() => setToggling("Reviewed")} className={`btns rounded-r-md ${toggling == "Reviewed" && '!bg-purple-500 !text-white'}`}>Reviewed</button> */}
        </div>
    );
};

export default Btns;
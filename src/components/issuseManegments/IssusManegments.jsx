import Btns from "./btns/Btns";
import { use, useState } from 'react';
import Cards from "./cards/Cards";
import Banner from "../banner/Banner";

const IssusManegments = ({ fetchPromiss }) => {

    const [toggling, setToggling] = useState("All")
    const datas = use(fetchPromiss)
    const [data, setData] = useState(datas)

    const filteredData = data.filter(element => toggling == "All" ? element : element.status == toggling)

    return (
        <>
            <Banner status={data}></Banner>

            <Btns
                toggling={toggling}
                setToggling={setToggling}>
            </Btns>
            <div className="grid grid-cols-3 gap-3 container mx-auto my-10">
                {
                    filteredData.length == 0
                        ? <div className="col-span-3 mx-auto"><h3 className="my-16 text-3xl font-bold text-purple-500">No Data!</h3></div>
                        : filteredData.map(card => <Cards key={card.ticketId} data={data} setData={setData} card={card}></Cards>)
               }
            </div>
        </>


    );
};

export default IssusManegments;
import Btns from "./btns/Btns";
import { use, useState } from 'react';
import Cards from "./cards/Cards";
import Banner from "../banner/Banner";

    const IssusManegments = ({ fetchPromiss }) => {

    const [toggling, setToggling] = useState("All")
    const datas = use(fetchPromiss)
    const [data, setStatus] = useState(datas)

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
                    filteredData.map(data => <Cards key={data.ticketId} data={data}></Cards>)
                }

            </div>
        </>


    );
};

export default IssusManegments;
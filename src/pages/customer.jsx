import { User } from "lucide-react"
import StateCard from "../components/stateCard"

import axios from 'axios';
import { useState } from "react";

// 1. Base Axios Instance create karein
export const api = axios.create({
  baseURL: 'http://localhost:3000', // Aapka API Base URL
  timeout: 10000, // 10 seconds timeout
});



const customerColumns = [
    { header: "Customer ID", accessor: "id" },
    { header: "Customer Name", accessor: "name" },
    { header: "Type", accessor: "type" },
    { header: "Phone", accessor: "phone" },
    { header: "Email", accessor: "email" },
    { header: "Address", accessor: "address" },
    { header: "Action", accessor: "action" },
];
function Customers() {

    const [customers, setCustomers] = useState([])


    async function fetchCustomers() {
        try{
            const {data} = await api.get("/customers")

        } catch (error){
            console.log(error);
        }
    }




    return (
        <div>

            <div className="flex gap-5 p-5">
                <StateCard title={"Customers"} value={45} icon={<User />} />
                <StateCard title={"Customers"} value={45} icon={<User />} />
                <StateCard title={"Customers"} value={45} icon={<User />} />
                <StateCard title={"Customers"} value={45} icon={<User />} />
            </div>
            <div>
                <Table
                    title="Customers"
                    orderColumns={customerColumns}
                    data={customers}
                />
            </div>

        </div>
    )
}

export default Customers
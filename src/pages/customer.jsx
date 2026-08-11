import { User } from "lucide-react"
import StateCard from "../components/stateCard"
import axios from 'axios';
import { useEffect, useState } from "react";
import Table from "../components/table";
import SearchBar from "../components/searchbar";
import AddCustomer from "../components/addCustomer";
import Modal from "../components/modal";

// 1. Base Axios Instance create karein
export const api = axios.create({
    baseURL: 'http://localhost:3000', // Aapka API Base URL
    timeout: 10000, // 10 seconds timeout
});



const customerColumns = [
    { header: "Customer ID", accessor: "customerCode" },
    { header: "Customer", accessor: "name" },
    { header: "Phone", accessor: "phone" },
    { header: "Email", accessor: "email" },
    { header: "Status", accessor: "status" },
    { header: "Action", accessor: "action" },
];
function Customers() {

    const [customers, setCustomers] = useState([])
    const [isOpen, setIsOpen] = useState(false)
    const [modalType, setModalType] = useState("")
    const [selectedData, setSelectedData] = useState()

    useEffect(() => {
        fetchCustomers()
    }, [])


    async function fetchCustomers() {
        try {
            const { data } = await api.get("/customers")
            setCustomers(data)
        } catch (error) {
            console.log(error);
        }
    }

    console.log(customers);



    return (
        <div>
            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Customer"
            >
                {modalType === "addCustomer" && (
                    <AddCustomer />
                )}
            </Modal>
            <div className="flex gap-5 p-5">
                <StateCard title={"Customers"} value={45} icon={<User />} />
                <StateCard title={"Customers"} value={45} icon={<User />} />
                <StateCard title={"Customers"} value={45} icon={<User />} />
                <StateCard title={"Customers"} value={45} icon={<User />} />
            </div>
            <div className="flex justify-between">
                <SearchBar />
                <button
                    className="bg-blue-600 p-2 rounded-xl text-white font-bold"
                    onClick={() => {
                        setModalType("addCustomer");
                        setIsOpen(true);
                    }}
                >
                    Add Customer
                </button>
            </div>
            <div>
                <Table
                    title="Customers"
                    columns={customerColumns}
                    data={customers}
                />
            </div>

        </div>
    )
}

export default Customers
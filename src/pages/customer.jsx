import { User } from "lucide-react"
import StateCard from "../components/stateCard"



function Customers() {
    return(
        <div>
            
            <div className="flex gap-5 p-5">
                <StateCard title={"Customers"} value={45} icon={<User/>} />
                <StateCard title={"Customers"} value={45} icon={<User/>} />
                <StateCard title={"Customers"} value={45} icon={<User/>} />
                <StateCard title={"Customers"} value={45} icon={<User/>} />
            </div>

        </div>
    )
}

export default Customers
import {Link} from "react-router-dom";
import "./LeftBar.css";

const LeftBar = () =>{
    return(
        <>
            <aside className="admin-sidebar d-flex flex-column align-items-center gap-5">
                <ul className="admin-panel">
                    <li><Link to="Country/create">Create Country</Link></li>
                    <li><Link to="Country/delete">Delete Country</Link></li>
                    <li><Link to="Country/update">Update Country</Link></li>
                    <li><Link to="City/create">Create City</Link></li>
                    <li className={"mt-5"}><Link to="/Admin">Countries</Link></li>
                </ul>
            </aside>
        </>
    );
}

export default LeftBar;
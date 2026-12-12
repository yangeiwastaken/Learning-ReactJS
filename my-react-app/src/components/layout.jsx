import { Outlet } from "react-router-dom";
import Navbar from "../navbar";

function Layout() {
    return(
        <>
            <Navbar />
            <main className="page-content">
                <Outlet />
            </main>
        </>
    )
}

export default Layout
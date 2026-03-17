import { useEffect, useState } from "react";
import api from "../api/axios";

function Clinic() {

    const [clinic, setClinic] = useState({});

    useEffect(() => {
        fetchClinic();
    }, []);

    const fetchClinic = async () => {
        const res = await api.get("/admin/clinic");
        console.log(res.data);
        setClinic(res.data);
    };

    return (
        <>
            

            <div className="card" style={{ margin: " 50px 100px" }}>
                <div className="card-body">
                    <h5 className="card-title">{clinic.name}</h5>
                    <h6 className="card-subtitle mb-2 text-body-secondary">Code: {clinic.code}</h6>
                    {/* <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p> */}
                    <a className="card-link">Users: {clinic.userCount}</a>
                    <a className="card-link">Appointments: {clinic.queueCount}</a>
                </div>
            </div>
        </>
    )
}

export default Clinic;
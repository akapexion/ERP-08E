import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const Employees = () => {       

    const [empData, setEmpData] = useState([]);

    const fetchEmployees = async() => {
        try{
            const response = await axios.get("http://localhost:3000/getemployees");

            console.log(response.data.employees);
            setEmpData(response.data.employees);
        }
        catch(err){
            console.log(err);
        }
    }

    useEffect(() => {
        fetchEmployees();
    }, [])


    return (
        <>

            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {empData.map((e, i) => (
                        <tr key={e._id}>
                            <th>{i+1}</th>
                            <td>{e.employee_name}</td>
                            <td>{e.employee_email}</td>
                            <td>{e.employee_age}</td>
                            <td>
                                <button className="btn btn-active btn-info">Edit</button>
                                <button className="btn btn-active btn-error">Delete</button>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </>
    )
}

export default Employees
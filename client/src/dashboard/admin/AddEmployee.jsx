import React, { useState } from 'react'
import axios from 'axios'

const AddEmployee = () => {

  const [empName, setEmpName] = useState("");
  const [empEmail, setEmpEmail] = useState("");
  const [empAge, setEmpAge] = useState("");

  const handleSubmission = async(e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/addemployee", {
        empName, empEmail, empAge
      });

      console.log(response);

      setEmpName("");
      setEmpEmail("");
      setEmpAge("");
    }
    catch(err){
      console.log(err);
    }
  }


  return (
    <>
      <form onSubmit={handleSubmission}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
          <legend className="fieldset-legend">Add Employee</legend>

          <label className="label">Employee Name</label>
          <input type="text" className="input w-full" placeholder="Employee Name" value={empName} onChange={(e) => setEmpName(e.target.value)} />

          <label className="label">Employee Email</label>
          <input type="email" className="input w-full" placeholder="Employee Email" value={empEmail} onChange={(e) => setEmpEmail(e.target.value)} />

          <label className="label">Employee Age</label>
          <input type="number" className="input w-full" placeholder="Employee Age" value={empAge} onChange={(e) => setEmpAge(e.target.value)} />

          <button className="btn btn-neutral mt-4">ADD</button>
        </fieldset>
      </form>
    </>
  )
}

export default AddEmployee
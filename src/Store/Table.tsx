import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "./Action/Action";
import { fetchDepartmentsClear } from "./Slice/Slice"
import "./table.css"


function Table() {

  const dispatch = useDispatch();   
     const { data = [], loading, error } = useSelector(
    (state: any) => state.department.departmentsData
  );
  
  const handleClear = () => {
    dispatch(fetchDepartmentsClear())
  }
      
  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);
  
 if (loading) {
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <div className="spinner-border text-primary"></div>
    </div>
  )
}
if (error) {
  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h3 style={{color:"red"}}>Error: {error}</h3>
    </div>
  )
}

  return (
    <div className="page-container">
      <div className="header">
      <h2 className="title">Department Machines</h2>
      
      <button onClick={handleClear} className="clear-btn">Clear All</button>
    </div>
  

    <div className="table-container">
    <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">Department</th>
            <th scope="col">Machine</th>
            <th scope="col">Status</th>
            <th scope="col">Operators</th>
          </tr>
        </thead>

        <tbody>
        
        { data?.map((dep: any) =>
            dep.machines?.map((machine: any) => (
              <tr  key={machine.machineId} >
                <td>{dep.name}</td>
                <td>{machine.machineId}</td>
                <td>{machine.status}</td>
                <td>
                  {machine.operators
                    ?.map((op: any) => op.name)
                    .join(", ")}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
      </div>
  );
}


export default Table;

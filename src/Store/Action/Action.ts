import { useDispatch } from "react-redux";
import {
  fetchDepartmentsLoading,
  fetchDepartmentsSuccess,
  fetchDepartmentsError,
  fetchDepartmentsClear,
} from "../Slice/Slice";
import axios from "axios";



export const fetchData: any = () => {
    return async (dispatch : any) => {
        dispatch(fetchDepartmentsLoading());
    try{
        const response: any = await axios.get(
           "http://localhost:5000/departments" 
        )
        setTimeout(() => {
          dispatch(fetchDepartmentsSuccess
          (response?.data?.data.departments));
        },2000 );
        
    }catch (error: any) {
        dispatch(fetchDepartmentsError(error.message));
    }
    }
}
  

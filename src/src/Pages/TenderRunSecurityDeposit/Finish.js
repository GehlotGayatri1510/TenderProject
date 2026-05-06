import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import 'bootstrap/dist/css/bootstrap.min.css';
import New_Table from "../New Tender/New_Table";
import { Fn_FillListData } from "../../store/Functions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import {
  Fn_AddEditData
} from "../../store/Functions";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
const Finish = () => {   
    const navigate = useNavigate();
    const [selectedRows, setSelectedRows] = useState([]);
    const [modal1, setModal1] = useState(false);
    const toggleWorker = () => setModal1(!modal1);
    const dispatch = useDispatch();
    const[tenderArray, setTenderArray] = useState([]);
      const [state, setState] = useState({
        id: 0, 
        FileNo: [],
        FormNoArray: [],
        FillArray: [],
        WorkerDetails:[],
        F_WorkTypeMaster: [],
        F_TenderDepartment: [],
        F_CityMaster:[],
        formData: {},
        isProgress: true,
        });
       
    const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
    const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`;
    const API_URL2 = API_WEB_URLS.MASTER + "/0/token/PaymentReceivedSecurity";


   useEffect(() => {
    Fn_FillListData(
      dispatch,
      setTenderArray,
      "gridData",
      `${API_URL2}/Id/${38}`
    )
  }, []);
     
    

          const handleWorker = (row) => {   
            toggleWorker();
            Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL11 + "/Id/" + row.Id);
          } 

     

return(
      <div >
         <div style={{ marginTop: "20px" }}>
        <Breadcrumbs title="FINISH" breadcrumbItem="FINISH" />
        </div>
        {tenderArray.length > 0 && (
        <New_Table
        
      IsReceived = {true}
         data={tenderArray}
          headerBgColor="#f8d7da"
       
          
          handleWorker = {handleWorker}
        /> 
        )}

    <Modal isOpen={modal1} toggle={toggleWorker} size="lg">
                                                   <ModalHeader
                                                     toggle={toggleWorker}
                                                     style={{ backgroundColor: "#C6EBC5", color: "white" }}
                                                   >
                                                     <i className="fas fa-users me-2"></i>Work Description By Work Holder
                                                   </ModalHeader>
                                                   <ModalBody className="p-4">
                                                     {state.WorkerDetails.length > 0 ? (
                                                       <div className="table-responsive">
                                                         <table className="table table-bordered table-hover">
                                                           <thead>
                                                             <tr>
                                                               <th style={{ backgroundColor: "#f8d7da" }}>Worker</th>
                                                               <th style={{ backgroundColor: "#f8d7da" }}>
                                                                 From Position
                                                               </th>
                                                               <th style={{ backgroundColor: "#f8d7da" }}>
                                                                 To Position
                                                               </th>
                                                             </tr>
                                                           </thead>
                                                           <tbody>
                                                             {state.WorkerDetails.map((worker) => (
                                                               <tr key={worker.Id}>
                                                                 <td>{worker.Worker}</td>
                                                                 <td>{worker.FromPost}</td>
                                                                 <td>{worker.ToPost}</td>
                                                               </tr>
                                                             ))}
                                                           </tbody>
                                                         </table>
                                                       </div>
                                                     ) : (
                                                       <div className="text-center p-4">
                                                         <i className="fas fa-info-circle text-muted me-2"></i>
                                                         <span className="text-muted">No Data Available</span>
                                                       </div>
                                                     )}
                                                   </ModalBody>
                                                   <ModalFooter>
                                                     <Button color="secondary" onClick={toggleWorker}>
                                                       <i className="fas fa-times me-1"></i>Close
                                                     </Button>
                                                   </ModalFooter>
                                                 </Modal>
        </div>  
    )
    }
 export default Finish;
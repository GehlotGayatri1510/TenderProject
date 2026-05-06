import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
//import TenderTable from "./TenderTable";
import { API_WEB_URLS } from "../../constants/constAPI"; 
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
// import NewTable from "./NewTable";
import TenderTable from "./TenderTable";

const LeftLabourData = ({ headerState , tenderArray}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  // const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    formData: {},
    WorkerDetails:[],
    isProgress: true,
  });

  // const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/CurrentLabourData`;
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster"; 
      

  // useEffect(() => {
  //   Fn_FillListData(
  //     dispatch,
  //     setTenderArray,
  //     "gridData",
  //     `${API_URL1}/Id/62`
  //   );
  // }, [dispatch]);

  const handleWorker = (row) => {   
    toggleWorker();
    Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL2 + "/Id/" + row.Id);
}  

  
  return (
    <div className="page-content">
       <div style={{ marginTop: "-70px" }}>
      <Breadcrumbs title="LEFT LABOUR DATA" breadcrumbItem="LEFT LABOUR DATA" />
     
      <div style={{ overflowX: "auto" }}>
        <TenderTable
          data={tenderArray} 
          handleWorker = {handleWorker} 
        />

      </div>

      <Modal isOpen={modal1} toggle={toggleWorker} size="lg">
        <ModalHeader toggle={toggleWorker} className="bg-primary text-white">
          <i className="fas fa-users me-2"></i>Work Description By Work Holder
        </ModalHeader>
        <ModalBody className="p-4">
          {state.WorkerDetails.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th className="text-center bg-light">Worker</th>
                    <th className="text-center bg-light">From Position</th>
                    <th className="text-center bg-light">To Position</th>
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
    </div>
  );
};
export default LeftLabourData;

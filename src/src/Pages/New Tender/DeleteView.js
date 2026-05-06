import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import NewTender from "./NewTender";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import { API_WEB_URLS } from "../../constants/constAPI"; 
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Form,
  FormGroup,
  Label,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const DeleteView = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [state, setState] = useState({
    id: 0,
    WorkerDetails:[],
    formData: {},
    isProgress: true,
  });
 
  const API_URL8 = API_WEB_URLS.MASTER + "/0/token/NewTenderMaster";
  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`; 
  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/Delete_DataById";

  useEffect(() => {
    Fn_FillListData(dispatch, setTenderArray, "gridData", API_URL8 + "/Id/"+13)
    
  }, []);

  const handleRowSelection = (index) => {
    setSelectedRows((prevSelectedRows) =>
      prevSelectedRows.includes(index)
        ? prevSelectedRows.filter((i) => i !== index)
        : [...prevSelectedRows, index]
    );
  };

  function getCommaSeparatedIds() {
    let selectedIds = selectedRows.map((index) => tenderArray[index].Id);

    let commaSeparatedIds = selectedIds.join(",");
    return commaSeparatedIds;
  }

  // Handle btns of selected rows
  const handlebtn2 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
  }
  
    const IdsString = getCommaSeparatedIds();
    console.log("IdsString:", IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 12);
    formData.append("UserId", obj.Id);
    formData.append("SubmitLastDate",  '01-01-2000');
    formData.append("SubmitCopyLastDate",  '01-01-2000');
    formData.append("WorkingDate",  '01-01-2000');

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const handlebtn3 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
  }

    const IdsString = getCommaSeparatedIds();
    console.log("IdsString:", IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 14);
    formData.append("UserId", obj.Id);
    formData.append("SubmitLastDate",  '01-01-2000');
    formData.append("SubmitCopyLastDate",  '01-01-2000');

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const handleWorker = (row) => {   
     toggleWorker();
     Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL11 + "/Id/" + row.Id);
    }

  return (
    <div className="page-content">
       <div style={{ marginTop: "-70px" }}>
      <Breadcrumbs title="DELETE VIEW" breadcrumbItem="DELETE VIEW" />
     
      <div style={{ overflowX: "auto" }}>
        <TenderTable
          data={tenderArray}
          headerBgColor="#f8d7da"
        
          handleRowSelection={handleRowSelection}
          handleWorker = {handleWorker}
        />

     <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: '18vh'
        }}
      >
        <span style={{ marginRight: "20px" }}>
          <Button
            style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn2}
          >
            <span>RESENT TO TENDER ALL SEARCH</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>
                 
          <Button
            style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn3}
          >
            <span>TIME FOR NEXT TENDER</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button> 
          </span>       
      </div>
  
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
      </div>
    </div>
  );
};
export default DeleteView;

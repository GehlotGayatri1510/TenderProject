import React, { useState, useEffect, useMemo } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { Fn_FillListData, Fn_GetReport, Fn_AddEditData } from "../../store/Functions";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import New_Table from "../New Tender/New_Table";
import {
  Row,
  Col,
  Button,
  Modal,
} from "react-bootstrap";
 

const PageList_LeftStaff = () => {
   const [modalOpen, setModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    FillArray1: [],
    F_JoiningPost: "",
    isLeft : "",
    formData: {},
    isProgress: true,
  });
  const [tenderArray, setTenderArray] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const breadCrumbTitle = "Staff Report";
  const breadcrumbItem = "Staff Report";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/StaffMasterrrLeft";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/JoiningPost";
  const API_URL_GET = `${API_WEB_URLS.GetJoiningPost}/0/token`;
  const API_URL_Left = `${API_WEB_URLS.UpdateStaff}/0/token`; 

  useEffect(() => {  
      //await Fn_FillListData(dispatch, setGridData, "gridData", API_URL + "/Id/0");
    Fn_FillListData(dispatch, setState, "FillArray", API_URL1 + "/Id/0");    
  }, [dispatch, API_URL]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (name === "F_JoiningPost") {
      let vformData = new FormData();
      vformData.append("F_JoiningPost", value);
      vformData.append("isLeft", state.isLeft);
      Fn_GetReport(
        dispatch,
        setTenderArray,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    }
  };

  const handleDeleteClick = (row) => {
      setSelectedId(row.Id);
      setModalOpen(true);
    };
    
    const handleSubmit = () => {  
      //if (selectedId) {
       console.log('Id', selectedId);
  
        const obj = JSON.parse(localStorage.getItem("YesBank"));
        let formData = new FormData();
        formData.append("isLeft", true);
        formData.append("UserId", obj.Id);
  
          Fn_AddEditData(
            dispatch,
            setState,
            { arguList: { id: selectedId, formData: formData } },
            API_URL_Left,
            true,
            "memberid",
            navigate,
            '#'
          );
      //}
      setModalOpen(false);
    };
 

  // const columns = useMemo(
  //   () => [
  //     { Header: "Serial No", accessor: (row, index) => index + 1 },
  //     { Header: "Name", accessor: "Name" },
  //     { Header: "PostName", accessor: "PostName" },
  //     { Header: "RelativeName", accessor: "RelativeName" },
  //     { Header: "Relative Type", accessor: "RelativeType" },
  //     { Header: "JoiningDate", accessor: "JoiningDate" },
  //     { Header: "LeftDate", accessor: "LeftDate" },
  //     { Header: "MobileNo", accessor: "MobileNo" },
  //     { Header: "AadharNo", accessor: "AadharNo" },
  //   ],
  //   []
  // ); 

  return (
    <div className="page-content">
       
        <Breadcrumbs title={breadCrumbTitle} breadcrumbItem={breadcrumbItem} />

        <Row className="mb-2">
           
          <Col md="4">
          <select
  id="SelectLeft"
  name="isLeft"
  value={state.isLeft}
  onChange={handleChange}
  className="form-control"
>
  <option value="">Select Staff Report</option>
  <option value="0">Current</option>
  <option value="1">Left</option>
</select>

          </Col>

          <Col md="4">
            <select
              id="SelectPost"
              name="F_JoiningPost"
              value={state.F_JoiningPost}
              onChange={handleChange}
              className="form-control"
            >
              <option value="">Select Joining Post</option>
              {state.FillArray?.map((data) => (
                <option key={data.Id} value={data.Id}>
                  {data.Name}
                </option>
              ))}
            </select>
          </Col>

         
        </Row>

       <div style={{ overflowX: "auto" }}>
              <New_Table
                data={tenderArray} 
                headerBgColor="#f8d7da"
                SerialNoColor="#C6EBC5"
                handleDeleteClick={(row) => {
                  console.log("Row Passed to Delete Click:", row); // Debugging
                  handleDeleteClick(row);
                }}
              />
      
            </div>


            <Modal show={modalOpen} onHide={() => setModalOpen(false)} centered>
                    <Modal.Body style={{ backgroundColor: "#C6EBC5", color: "black" }}>
                      <p>Are you sure you want to remove this person? Doing so will unassign all posts currently assigned to them.</p>
                    </Modal.Body>
                    <Modal.Footer>
                      <Button variant="danger" onClick={handleSubmit}>
                        Yes
                      </Button>
                      <Button variant="secondary" onClick={() => setModalOpen(false)}>
                        No
                      </Button>
                    </Modal.Footer>
                  </Modal>
      
    </div>
  );
};

export default PageList_LeftStaff;

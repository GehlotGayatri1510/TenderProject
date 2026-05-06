import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Col, Container, Row } from "reactstrap";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Fn_AddEditData,
  Fn_DisplayData,
  Fn_FillListData,
} from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import Breadcrumbs from "../../components/Common/Breadcrumb";

function AddEdit_PartnerMaster() {
  const API_URL_SAVE = `${API_WEB_URLS.PartnerMaster}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster/Id`;
  const API_URL = API_WEB_URLS.MASTER + "/0/token/PartnerMaster";
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    formData: {},
    OtherDataScore: [],
    isProgress: true,
  });
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;
    Fn_FillListData(dispatch, setState, "FillArray", API_URL + "/Id/0");
    if (Id > 0) {
      setState((prevState) => ({
        ...prevState,
        id: Id,
      }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
    }
  }, [location.state, dispatch]);

  const validationSchema = Yup.object({
    Name: Yup.string().required("Name is required"),
  });

   
  const handleSubmit = async (values) => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData = new FormData();
    formData.append("Name", values.Name);
    formData.append("UserId", obj.Id);
  
    try {
      const response = await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: state.id, formData } },
        API_URL_SAVE,
        true,
        "memberid",
        navigate,
        "/PartnerMaster"
      );
  
      // Optional: Check if returned ID is -1 (duplicate)
      if (response?.Id === -1) {
         alert("Duplicate name found. Please use a different spelling.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
       alert("Duplicate name found. Please use a different spelling.");
    }
  };

  return (
    <div className="page-content">
        <Container boxed={true}>
        <Breadcrumbs title="Create Partner Master" breadcrumbItem="Create Partner Master" />
      <Formik
        initialValues={state.formData}
        enableReinitialize={true}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        <Form className="form-horizontal">
          <Row>
            <Col lg="6" className="mb-3">
              <label htmlFor="Name" className="form-label">
                Name
              </label>
              <Field className="form-control" type="text" name="Name" />
              <ErrorMessage
                name="Name"
                component="div"
                className="text-danger"
              />
            </Col>
          </Row>

          <button type="submit" className="btn btn-primary btn-block">
            Submit
          </button>
        </Form>
      </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_PartnerMaster;

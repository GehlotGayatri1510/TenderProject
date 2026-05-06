import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Col, Container, Row } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fn_AddEditData, Fn_DisplayData, Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';
import Breadcrumbs from '../../components/Common/Breadcrumb';

function AddEdit_PostGroupMaster() {
  const API_URL_SAVE = `${API_WEB_URLS.PostGroupMaster}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/PostGroupEdit/Id`;
  const API_URL = `${API_WEB_URLS.MASTER}/0/token/DepartmentMaster`;
  
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    formData: {},
    isProgress: true,
  });

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;

    // Fetch departments and update FillArray
    Fn_FillListData(dispatch, setState, "FillArray", `${API_URL}/Id/0`);

    if (Id > 0) {
      // Set ID in state and fetch data for editing
      setState((prevState) => ({ ...prevState, id: Id }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
    }
  }, [location.state, dispatch]);

  const validationSchema = Yup.object({
    Name: Yup.string().required('Name is required'),
    Code: Yup.string().required('Code is required'),
    F_DepartmentMaster: Yup.string().required('Department is required'),
  });

  const handleSubmit = (values) => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData = new FormData();
    formData.append("Name", values.Name);
    formData.append("Code", values.Code);
    formData.append("F_DepartmentMaster", values.F_DepartmentMaster);
    formData.append("UserId", obj.Id);

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      '/PostGroupMaster'
    );
  };

  return (
    <div className='page-content'>
      <Container boxed={true}>
        <Breadcrumbs title="Post Group Master" breadcrumbItem="Masters" />
        <Formik
          initialValues={state.formData}
          enableReinitialize={true}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="form-horizontal">
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_DepartmentMaster" className="form-label">Department</label>
                <Field
                  className="form-control"
                  as="select"
                  name="F_DepartmentMaster"
                >
                  <option value="">Select Department</option>
                  {state.FillArray.map((type) => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_DepartmentMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="Name" className="form-label">Name</label>
                <Field className="form-control" type="text" name="Name" />
                <ErrorMessage name="Name" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="Code" className="form-label">Code</label>
                <Field className="form-control" type="text" name="Code" />
                <ErrorMessage name="Code" component="div" className="text-danger" />
              </Col>
            </Row>
            <button type="submit" className="btn btn-primary btn-block">Submit</button>
          </Form>
        </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_PostGroupMaster;

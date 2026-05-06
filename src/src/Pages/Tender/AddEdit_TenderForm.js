import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup' ;
import { Col, Container, Row } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fn_AddEditData, Fn_DisplayData, Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';
import Breadcrumbs from '../../components/Common/Breadcrumb';

function AddEdit_TenderForm() {
  const API_URL_SAVE = `${API_WEB_URLS.TenderMaster}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/TenderMasterEdit/Id`;
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/DepartmentMaster/Id/0";
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/CityMaster/Id/0";
  const API_URL3 = API_WEB_URLS.MASTER + "/0/token/WorkTypeMaster/Id/0";
  const API_URL4 = API_WEB_URLS.MASTER + "/0/token/StatusMaster/Id/0";
  const [state, setState] = useState({
    id: 0,
    FillArrayDept: [],
    FillArrayCity: [],
    FillArrayWorkType: [],
    FillArrayStatus: [],
    formData: {},
    isProgress: true,
  });

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;
    Fn_FillListData(dispatch, setState, "FillArrayDept", API_URL1 );
    Fn_FillListData(dispatch, setState, "FillArrayCity", API_URL2 );
    Fn_FillListData(dispatch, setState, "FillArrayWorkType", API_URL3 );
    Fn_FillListData(dispatch, setState, "FillArrayStatus", API_URL4 );

    if (Id > 0) {
      setState(prevState => ({
        ...prevState,
        id: Id,
      }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
    }
  }, [location.state, dispatch]);

  const validationSchema = Yup.object({
    Name: Yup.string().required('Name is required'),
    FileNo: Yup.string().required('File Number is required'),
    TenderId: Yup.string().required('Tender ID is required'),
    TenderWork: Yup.string().required('Tender Work is required'),
    F_DepartmentMaster: Yup.string().required('Department is required'),
    F_CityMaster: Yup.string().required('City is required'),
    F_WorkTypeMaster: Yup.string().required('Work Type is required'),
    F_StatusMaster: Yup.string().required('Status is required'),
    TenderValue: Yup.number().required('Tender Value is required'),
    EMD: Yup.number().required('EMD is required'),
    ProcessingFees: Yup.number().required('Processing Fees are required'),
    TenderFees: Yup.number().required('Tender Fees are required'),
    WorkingDays: Yup.number().required('Working Days are required'),
    TenderSubmitLastDate: Yup.string().required('Tender Submit Last Date is required'),
    TenderSubmitHardCopyLastDate: Yup.string().required('Tender Submit Hard Copy Last Date is required'),
  });

  const handleSubmit = async (values) => {
    const formData = new FormData();
    Object.keys(values).forEach(key => {
      formData.append(key, values[key]);
    });

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      '/TenderMaster'
    );
  };

  return (
    <div className='page-content'>
      <Container boxed={true}>
     <Breadcrumbs title="Tender Form" breadcrumbItem="Tender" />
        <Formik
          initialValues={state.formData}
          enableReinitialize={true}
          validationSchema={validationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          <Form className="form-horizontal">
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="Name" className="form-label">Name</label>
                <Field className="form-control" type="text" name="Name" />
                <ErrorMessage name="Name" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="FileNo" className="form-label">File Number</label>
                <Field className="form-control" type="text" name="FileNo" />
                <ErrorMessage name="FileNo" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="TenderId" className="form-label">Tender ID</label>
                <Field className="form-control" type="text" name="TenderId" />
                <ErrorMessage name="TenderId" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="TenderWork" className="form-label">Tender Work</label>
                <Field className="form-control" type="text" name="TenderWork" />
                <ErrorMessage name="TenderWork" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_DepartmentMaster" className="form-label">Department</label>
                <Field className="form-control" as="select" name="F_DepartmentMaster">
                  <option value="">Select Department</option>
                  {state.FillArrayDept.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="F_DepartmentMaster" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_CityMaster" className="form-label">City</label>
                <Field className="form-control" as="select" name="F_CityMaster">
                  <option value="">Select City</option>
                  {state.FillArrayCity.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="F_CityMaster" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_WorkTypeMaster" className="form-label">Work Type</label>
                <Field className="form-control" as="select" name="F_WorkTypeMaster">
                  <option value="">Select Work Type</option>
                  {state.FillArrayWorkType.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="F_WorkTypeMaster" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_StatusMaster" className="form-label">Status</label>
                <Field className="form-control" as="select" name="F_StatusMaster">
                  <option value="">Select Status</option>
                  {state.FillArrayStatus.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="F_StatusMaster" component="div" className="text-danger" />
              </Col>
            </Row>
            {['TenderValue', 'EMD', 'ProcessingFees', 'TenderFees', 'WorkingDays'].map(field => (
              <Row key={field}>
                <Col lg="6" className="mb-3">
                  <label htmlFor={field} className="form-label">{field.replace(/_/g, ' ')}</label>
                  <Field className="form-control" type="number" name={field} />
                  <ErrorMessage name={field} component="div" className="text-danger" />
                </Col>
              </Row>
            ))}
            {['TenderSubmitLastDate', 'TenderSubmitHardCopyLastDate'].map(field => (
              <Row key={field}>
                <Col lg="6" className="mb-3">
                  <label htmlFor={field} className="form-label">{field.replace(/_/g, ' ')}</label>
                  <Field className="form-control" type="text" name={field} />
                  <ErrorMessage name={field} component="div" className="text-danger" />
                </Col>
              </Row>
            ))}
            <button type="submit" className="btn btn-primary btn-block">Submit</button>
          </Form>
        </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_TenderForm;

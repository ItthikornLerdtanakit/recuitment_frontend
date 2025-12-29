import { useEffect, useState } from 'react';

// นำเข้ามาจาก Bootstrap
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/form';
import Button from 'react-bootstrap/Button';

import Sidebar from '../component/sidebar';
import { CustomSelect } from '../component/customselect';
import { save_requisition } from '../component/connectdatabase';
import { alertsmall, alerterror } from '../component/sweetalerttwo';

const Recuitment_requistion = () => {
    useEffect(() => {
        document.title = 'Recuitment Requistion';
    }, []);

    const [SelectDepartment, setSelectDepartment] = useState('People and Administration');
    const [EmployType, setEmployType] = useState('');
    const Options_Reason = [{ value: 'New hire', label: 'New hire' }, { value: 'replace', label: 'replace' }];
    const [SelectReason, setSelectReason] = useState('');

    const SendData = async (status: string) => {
        const pos_req = document.getElementById('pos_req') as HTMLInputElement;
        const num_of_req = document.getElementById('num_of_req') as HTMLInputElement;
        const period_year = document.getElementById('period_year') as HTMLInputElement;
        const period_month = document.getElementById('period_month') as HTMLInputElement;
        const name_of_repla = document.getElementById('name_of_repla') as HTMLInputElement;
        const pos_job_pur = document.getElementById('pos_job_pur') as HTMLInputElement;
        const main_req = document.getElementById('main_req') as HTMLInputElement;
        const key_req = document.getElementById('key_req') as HTMLInputElement;
        if (!pos_req.value || !SelectDepartment || !num_of_req.value || !EmployType || !period_year.value || !period_month.value || !SelectReason || !name_of_repla.value || !pos_job_pur.value || !main_req.value || !key_req.value) {
            return;
        }
        const data = [{
            requisition_position: pos_req.value,
            department_id: 11,
            requisition_request: Number(num_of_req.value),
            requisition_type: EmployType,
            requisition_year: Number(period_year.value),
            requisition_month: Number(period_month.value),
            requisition_reason: SelectReason,
            requisition_name: name_of_repla.value,
            requisition_job: pos_job_pur.value,
            requisition_main: main_req.value,
            requisition_key: key_req.value,
            requisition_status: status
        }];
        const result = await save_requisition(data, 'insert');
        if (result === 'success') {
            alertsmall('success', 'Add Employee Successfully.');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    return (
        <div className='d-flex'>
            <Sidebar page={2} />
            <Container fluid className='margintop'>
                <Row className='midpoint mt-4'>
                    <div style={{ width: '97%' }}>
                        <h2>Recuitment Requisition</h2>
                        <hr style={{ border: '2px solid #000' }} />
                        <Row className='mb-3'>
                            <Col md={2} className='d-flex align-items-center'>
                                <b>Position Requisition</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control type='text' id='pos_req' placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2} className='d-flex align-items-center'>
                                <b>Department</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control type='text' id='dept' value={SelectDepartment} readOnly placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2} className='d-flex align-items-center'>
                                <b>Number of Request</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control type='number' id='num_of_req' placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2}>
                                <b>Employment Type</b>
                            </Col>
                            <Col md={5}>
                                <Row className='mb-3'>
                                    <Col className='col-3'>
                                        <Form.Check type='radio' label='Permanent' name='employ_type' value='permanent' checked={EmployType === 'permanent'} onChange={(e) => setEmployType(e.target.value)} placeholder='' />
                                    </Col>
                                </Row>
                                <Row className='mb-3'>
                                    <Col className='col-3 d-flex align-items-center'>
                                        <Form.Check type='radio' label='Temporary' name='employ_type' value='temporary' checked={EmployType === 'temporary'} onChange={(e) => setEmployType(e.target.value)} placeholder='' />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col className='col-2 d-flex align-items-center' style={{ marginLeft: 26 }}>
                                        <span>Period</span>
                                    </Col>
                                    <Col className='col-3'>
                                        <Form.Control type='number' id='period_year' placeholder='' />
                                    </Col>
                                    <Col className='col-1 d-flex align-items-center'>
                                        <span>Year</span>
                                    </Col>
                                    <Col className='col-3 ms-3'>
                                        <Form.Control type='number' id='period_month' placeholder='' />
                                    </Col>
                                    <Col className='col-1 d-flex align-items-center'>
                                        <span>Month</span>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2} className='d-flex align-items-center'>
                                <b>Reason to requisition</b>
                            </Col>
                            <Col md={5}>
                                <CustomSelect value={SelectReason} onChange={(value) => setSelectReason(value)} options={Options_Reason} width='100%' dot={false} error={false} />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2} className='d-flex align-items-center'>
                                <b>Name of Replacement</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control type='text' id='name_of_repla' placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2}>
                                <b>Position Job Purpose</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control as='textarea' rows={3} id='pos_job_pur' placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2}>
                                <b>Main Responsibilities</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control as='textarea' rows={3} id='main_req' placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={2}>
                                <b>Key Requirements</b>
                            </Col>
                            <Col md={5}>
                                <Form.Control as='textarea' rows={3} id='key_req' placeholder='' />
                            </Col>
                        </Row>
                        <Row className='mb-3'>
                            <Col md={12} className='midpoint'>
                                <Button variant='warning' style={{ width: 200, fontWeight: 'bold' }} onClick={() => SendData('SAVE')}>Save</Button>
                                <Button variant='warning ms-5' style={{ width: 200, fontWeight: 'bold' }} onClick={() => SendData('SUBMIT')}>Submit</Button>
                            </Col>
                        </Row>
                    </div>
                </Row>
            </Container>
        </div>
    )
}

export default Recuitment_requistion;
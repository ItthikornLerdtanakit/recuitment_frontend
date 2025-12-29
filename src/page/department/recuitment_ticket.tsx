import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// นำเข้ามาจาก Bootstrap
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';

import type { RequisitionItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_requisition } from '../component/connectdatabase';

const Recuitment_ticket = () => {
    const navigate = useNavigate();
    
    useEffect(() => {
        document.title = 'Recuitment Ticket';
        get_database();
    }, []);

    const [Requisition, setRequisition] = useState<RequisitionItem[]>([]);
    const get_database = async () => {
        const result = await get_requisition(11);
        setRequisition(result);
    }

    return (
        <div className='d-flex'>
            <Sidebar page={3} />
            <Container fluid className='margintop'>
                <Row className='midpoint mt-4'>
                    <div style={{ width: '97%' }}>
                        <h2>Recuitment Ticket</h2>
                        <hr style={{ border: '2px solid #000' }} />
                        <Row>
                            <Table striped hover className='tbresponsive' style={{ fontSize: 14 }}>
                                <thead>
                                    <tr>
                                        <th>Recruitment Req. no.</th>
                                        <th>Position Requisition</th>
                                        <th>Department</th>
                                        <th>Number of Request</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Requisition.map(data => (
                                        <tr key={data.requisition_id} style={{ cursor: 'pointer' }} onClick={() => navigate('/recuitment_req_no', { state: data })}>
                                            <td>{data.requisition_id}</td>
                                            <td>{data.requisition_position}</td>
                                            <td>{data.department_name}</td>
                                            <td>{data.requisition_request}</td>
                                            <td>{data.requisition_status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Row>
                    </div>
                </Row>
            </Container>
        </div>
    )
}

export default Recuitment_ticket;
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// นำเข้ามาจาก Bootstrap
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import type { RequisitionItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';

const Recuitment_ticket = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    useEffect(() => {
        if (!location.state) {
            navigate(-1);
        }
        console.log(location.state);
        document.title = 'Recuitment Req. No.' + location.state.requisition_id;
    }, []);

    return (
        <div className='d-flex'>
            <Sidebar page={3} />
            <Container fluid className='margintop'>
                <Row className='midpoint mt-4'>
                    <div style={{ width: '97%' }}>
                        <h2>Recuitment Req. No. {location.state.requisition_id}</h2>
                        <hr style={{ border: '2px solid #000' }} />
                        <Row>
                            
                        </Row>
                    </div>
                </Row>
            </Container>
        </div>
    )
}

export default Recuitment_ticket;
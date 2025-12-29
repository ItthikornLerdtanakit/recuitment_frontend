import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// นำเข้า css ทั้งหมด
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/style.css';
import './css/sidebar.css';

// ทั้งหมด
import Index from './page/index';
import OrganizationAndManpower from './page/department/organization_and_manpower';
import RecuitmentRequisition from './page/department/recuitment_requisition';
import RecuitmentTicket from './page/department/recuitment_ticket';
import RecuitmentReqNo from './page/department/recuitment_req_no';

const Main = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Index />}></Route>
                <Route path='/organization_and_manpower' element={<OrganizationAndManpower />}></Route>
                <Route path='/recuitment_requisition' element={<RecuitmentRequisition />}></Route>
                <Route path='/recuitment_ticket' element={<RecuitmentTicket />}></Route>
                <Route path='/recuitment_req_no' element={<RecuitmentReqNo />}></Route>
            </Routes>
        </BrowserRouter>
    )
}

createRoot(document.getElementById('root')!).render(<Main />);
import { useEffect } from 'react';

// นำเข้ามาจาก Bootstrap
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Sidebar from '../component/sidebar';

import FilePdf from '../../assets/test.pdf';
import { Document, Page, pdfjs } from "react-pdf";
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const Organization_and_manpower = () => {
    useEffect(() => {
        document.title = 'Organization And Manpower';
    }, []);

    return (
        <div className='d-flex'>
            <Sidebar page={1} />
            <Container className='margintop'>
                <Row className='midpoint mt-4'>
                    <fieldset className='card-profile'>
                        <legend style={{ fontSize: 24 }}>Employee Management</legend>
                        <Row className='pb-2'>
                            <Col className='col-4'>
                                <p className='headertext mb-2'>Employee ID:</p>
                                <p className='headertext mb-2'>Name:</p>
                                <p className='headertext mb-2'>Department:</p>
                                <p className='headertext mb-2'>Position:</p>
                            </Col>
                            <Col className='col-8'>
                                <p className='mb-2'>NOK20081</p>
                                <p className='mb-2'>Itthikorn Lerdtanakit</p>
                                <p className='mb-2'>Information Technology</p>
                                <p className='mb-2'>Web Developer</p>
                            </Col>
                        </Row>
                    </fieldset>
                </Row>
                <Row style={{ width: '100%'}} className='mt-5'>
                    {/* <embed src={FilePdf} width="100%" height="600px" /> */}
                    <Document file={FilePdf}>
                        <Page pageNumber={1} renderAnnotationLayer={false} renderTextLayer={false} className='midpoint' />
                    </Document>
                </Row>
            </Container>
        </div>
    )
}

export default Organization_and_manpower;
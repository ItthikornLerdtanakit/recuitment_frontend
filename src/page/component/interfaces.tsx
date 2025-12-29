export interface CustomJwtPayload {
    exp: number;
    iat: number;
    result_employee: UserItem;
}

export interface ModalItem {
    ShowModal: boolean;
    handleCloseModal: () => void;
}

export interface UserItem {
    department_id: number;
    department_name: string;
    employee_annotation: string;
    employee_code: string;
    employee_created_at: string;
    employee_email: string;
    employee_id: number;
    employee_nameen: string;
    employee_nameth: string;
    employee_oid: string;
    employee_position: string;
    employee_level: string;
    employee_status: string;
    employee_supervisor: string;
    employee_usertype: string;
}

export interface RequisitionItem {
    requisition_id?: string;
    requisition_position: string;
    department_id: number,
    department_name?: string,
    requisition_request: number,
    requisition_type: string,
    requisition_year: number;
    requisition_month: number;
    requisition_reason: string;
    requisition_name: string;
    requisition_job: string;
    requisition_main: string;
    requisition_key: string;
    requisition_status: string;
}
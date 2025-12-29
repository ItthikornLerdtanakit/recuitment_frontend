import axios from 'axios';

import type { RequisitionItem } from './interfaces'; 

const ipaddress = import.meta.env.VITE_IPADDRESS;

// ตรวจสอบสิทธิ์ว่ามีสิทธิ์การเข้าถึงหรือไม่
export const check_permission = async (oid: string) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_CHECK_PERMISSION, { oid });
        return response.data
    } catch (error) {
        console.error(error);
    }
}

// ออกจากระบบและเคลียร์ session ทุกอย่าง
export const logout = async () => {
    localStorage.removeItem(import.meta.env.VITE_TOKEN);
    globalThis.location.href = import.meta.env.VITE_REDIREACT_APPCENTER;
}

export const save_requisition = async (data: RequisitionItem[], status: string) => {
    try {
        console.log(ipaddress + import.meta.env.VITE_SAVE_REQUISITION);
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_REQUISITION, { data, status });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_requisition = async (department_id: number) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_GET_REQUISITION, { department_id });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}
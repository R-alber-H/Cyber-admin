import { useState, useEffect } from "react";
import { getReport } from "../services/reportService";

export function useReport() {
    const [report, setReport] = useState({});
    const [cargando, setCargando] = useState(false);

    const cargarReport = async () => {
        setCargando(true)
        try {
            const data = await getReport()
            setReport(data)
        } catch (error) {
            console.error("Error al obtener los reportes:", error);
            throw error;
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarReport()
    }, [])

    return {
        report,
        cargarReport
    }
}
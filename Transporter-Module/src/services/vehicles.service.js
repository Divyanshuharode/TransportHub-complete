
import api from "./api";

export const getCardsDataApi = () => api.post("/api/vehicles/count");
export const getVehiclesApi = () => api.post("/api/getvehicles");
export const addVehiclesApi = (data) => api.post("/api/addvehicle", data);

// UPDATE VEHICLE DETAILS (STATUS REMOVED)
export const updateVehicleApi = (vehicle_id, data) => api.post(`/api/updatevehicle/${vehicle_id}`, data);

// TRANSPORTER: UPDATE OWN VEHICLE STATUS
export const updateTransporterVehicleStatusApi = (vehicle_id, status) =>
    api.patch(`/api/transporter/vehicles/${vehicle_id}/status`, { status });

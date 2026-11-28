import axiosService from "../api/axiosService";

// Get all bikes
export const getAllBikesApi = async () => {
    return await axiosService("GET", "/bikes", {});
};

// Get single bike
export const viewBikeApi = async (id) => {
    return await axiosService("GET",`/bikes/${id}`, {});
};

// Add bike
export const addBikeApi = async (bikeDetails) => {
    return await axiosService("POST", "/bikes", bikeDetails);
};

// Delete bike
export const deleteBikeApi = async (id) => {
    return await axiosService("DELETE", `/bikes/${id}`, {});
};

// Update bike
export const editBikeApi = async (id, bikeDetails) => {
    return await axiosService("PUT", `/bikes/${id}`, bikeDetails);
};

// Add booking
export const addBookingApi = async (bookingDetails) => {
    return await axiosService("POST", "/bookings", bookingDetails);
};

// Get all bookings
export const getAllBookingsApi = async () => {
    return await axiosService("GET", "/bookings", {});
};

// Delete booking
export const deleteBookingApi = async (id) => {
    return await axiosService("DELETE", `/bookings/${id}`, {});
};
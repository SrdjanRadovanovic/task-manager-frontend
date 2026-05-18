import { apiRequest } from "./client";

export const getTasks = () => {
    return apiRequest("/tasks");
}

export const createTask = (title: string) => {
    return apiRequest("/tasks", {
        method: "POST",
        body: JSON.stringify({ title }),
    });
};

export const deleteTask = (id: number) => {
    return apiRequest(`/tasks/${id}`, {
        method: "DELETE",
    });
};

export const updateStatus = (id: number, status: string) => {
    return apiRequest(`/tasks/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
    });
};
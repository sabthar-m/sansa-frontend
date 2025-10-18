import api from "./api";
import {
  TicketResponseDTO,
  TicketRequestDTO,
  TicketAssignRequestDTO,
  TicketFilters,
  PaginatedResponse,
  TicketAttachmentResponseDTO,
  TicketAttachmentUploadResponseDTO,
} from "@/types/ticket";

export const ticketService = {
  /**
   * Get all tickets with optional pagination and sorting
   */
  getAllTickets: async (
    filters?: TicketFilters
  ): Promise<PaginatedResponse<TicketResponseDTO>> => {
    const params = {
      page: filters?.page ?? 0,
      size: filters?.size ?? 10,
      sortBy: filters?.sortBy ?? "id",
      sortDirection: filters?.sortDirection ?? "DESC",
      unpaged: filters?.unpaged ?? false,
    };
    const response = await api.get<PaginatedResponse<TicketResponseDTO>>(
      "/api/tickets",
      { params }
    );
    return response.data;
  },

  /**
   * Get a single ticket by ID
   */
  getTicketById: async (id: number): Promise<TicketResponseDTO> => {
    const response = await api.get<TicketResponseDTO>(`/api/tickets/${id}`);
    return response.data;
  },

  /**
   * Create a new ticket
   */
  createTicket: async (
    ticket: TicketRequestDTO
  ): Promise<TicketResponseDTO> => {
    const response = await api.post<TicketResponseDTO>(
      "/api/tickets",
      ticket
    );
    return response.data;
  },

  /**
   * Update an existing ticket
   */
  updateTicket: async (
    id: number,
    ticket: TicketRequestDTO
  ): Promise<TicketResponseDTO> => {
    const response = await api.put<TicketResponseDTO>(
      `/api/tickets/${id}`,
      ticket
    );
    return response.data;
  },

  /**
   * Delete a ticket
   */
  deleteTicket: async (id: number): Promise<void> => {
    await api.delete(`/api/tickets/${id}`);
  },

  /**
   * Assign a ticket to a user
   */
  assignTicket: async (
    id: number,
    assignRequest: TicketAssignRequestDTO
  ): Promise<TicketResponseDTO> => {
    const response = await api.post<TicketResponseDTO>(
      `/api/tickets/${id}/assign`,
      assignRequest
    );
    return response.data;
  },

  /**
   * Unassign a ticket
   */
  unassignTicket: async (id: number): Promise<TicketResponseDTO> => {
    const response = await api.post<TicketResponseDTO>(
      `/api/tickets/${id}/unassign`
    );
    return response.data;
  },

  /**
   * Mark ticket as resolved
   */
  resolveTicket: async (id: number): Promise<TicketResponseDTO> => {
    const response = await api.post<TicketResponseDTO>(
      `/api/tickets/${id}/resolve`
    );
    return response.data;
  },

  /**
   * Reopen a ticket
   */
  reopenTicket: async (id: number): Promise<TicketResponseDTO> => {
    const response = await api.post<TicketResponseDTO>(
      `/api/tickets/${id}/reopen`
    );
    return response.data;
  },

  /**
   * Close a ticket
   */
  closeTicket: async (id: number): Promise<TicketResponseDTO> => {
    const response = await api.post<TicketResponseDTO>(
      `/api/tickets/${id}/close`
    );
    return response.data;
  },

  /**
   * Get all attachments for a ticket
   */
  getTicketAttachments: async (
    ticketId: number
  ): Promise<TicketAttachmentResponseDTO[]> => {
    const response = await api.get<TicketAttachmentResponseDTO[]>(
      `/api/tickets/${ticketId}/attachments`
    );
    return response.data;
  },

  /**
   * Upload an attachment to a ticket
   */
  uploadAttachment: async (
    ticketId: number,
    file: File,
    uploadedBy: string
  ): Promise<TicketAttachmentUploadResponseDTO> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post<TicketAttachmentUploadResponseDTO>(
      `/api/tickets/${ticketId}/attachments`,
      formData,
      {
        params: { uploadedBy },
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  /**
   * Download an attachment
   */
  downloadAttachment: async (attachmentId: number): Promise<Blob> => {
    const response = await api.get(
      `/api/tickets/attachments/${attachmentId}/download`,
      {
        responseType: "blob",
      }
    );
    return response.data;
  },

  /**
   * Delete an attachment
   */
  deleteAttachment: async (
    attachmentId: number,
    userId: string
  ): Promise<void> => {
    await api.delete(`/api/tickets/attachments/${attachmentId}`, {
      params: { userId },
    });
  },
};

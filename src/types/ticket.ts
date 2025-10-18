// TypeScript types generated from OpenAPI specification

export enum TicketStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  CLOSED = "CLOSED",
  REOPENED = "REOPENED",
}

export enum TicketPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
}

export interface TicketRequestDTO {
  title: string;
  description?: string;
  status: TicketStatus;
  priority: TicketPriority;
}

export interface TicketAttachmentResponseDTO {
  id: number;
  fileName: string;
  fileSize: number;
  contentType: string;
  uploadedBy: string;
  createdAt: string;
}

export interface TicketResponseDTO {
  id: number;
  title: string;
  description?: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignedToUserId?: string;
  attachments: TicketAttachmentResponseDTO[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketAttachmentUploadResponseDTO {
  id: number;
  ticketId: number;
  fileName: string;
  fileSize: number;
  contentType: string;
  message: string;
}

export interface TicketAssignRequestDTO {
  assignedToUserId: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface TicketFilters {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: "ASC" | "DESC";
  unpaged?: boolean;
}

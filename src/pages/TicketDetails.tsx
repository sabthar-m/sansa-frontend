import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketService } from "@/services/ticketService";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import StatusBadge from "@/components/StatusBadge";
import PriorityBadge from "@/components/PriorityBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import {
  ArrowLeft,
  Edit,
  Trash2,
  MoreVertical,
  UserPlus,
  UserMinus,
  CheckCircle,
  RotateCcw,
  XCircle,
  Paperclip,
  Download,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { TicketStatus } from "@/types/ticket";

const TicketDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [assignToUserId, setAssignToUserId] = useState("");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedBy, setUploadedBy] = useState("");

  // Fetch ticket details
  const {
    data: ticket,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["ticket", id],
    queryFn: () => ticketService.getTicketById(Number(id)),
    enabled: !!id,
  });

  // Mutation for assigning ticket
  const assignMutation = useMutation({
    mutationFn: ({ id, userId }: { id: number; userId: string }) =>
      ticketService.assignTicket(id, { assignedToUserId: userId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket assigned successfully");
      setAssignDialogOpen(false);
      setAssignToUserId("");
    },
    onError: () => {
      toast.error("Failed to assign ticket");
    },
  });

  // Mutation for unassigning ticket
  const unassignMutation = useMutation({
    mutationFn: (id: number) => ticketService.unassignTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket unassigned successfully");
    },
    onError: () => {
      toast.error("Failed to unassign ticket");
    },
  });

  // Mutation for resolving ticket
  const resolveMutation = useMutation({
    mutationFn: (id: number) => ticketService.resolveTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket marked as resolved");
    },
    onError: () => {
      toast.error("Failed to resolve ticket");
    },
  });

  // Mutation for reopening ticket
  const reopenMutation = useMutation({
    mutationFn: (id: number) => ticketService.reopenTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket reopened");
    },
    onError: () => {
      toast.error("Failed to reopen ticket");
    },
  });

  // Mutation for closing ticket
  const closeMutation = useMutation({
    mutationFn: (id: number) => ticketService.closeTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket closed");
    },
    onError: () => {
      toast.error("Failed to close ticket");
    },
  });

  // Mutation for deleting ticket
  const deleteMutation = useMutation({
    mutationFn: (id: number) => ticketService.deleteTicket(id),
    onSuccess: () => {
      toast.success("Ticket deleted successfully");
      navigate("/tickets");
    },
    onError: () => {
      toast.error("Failed to delete ticket");
    },
  });

  // Mutation for uploading attachment
  const uploadMutation = useMutation({
    mutationFn: ({ ticketId, file, uploadedBy }: { ticketId: number; file: File; uploadedBy: string }) =>
      ticketService.uploadAttachment(ticketId, file, uploadedBy),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      toast.success("Attachment uploaded successfully");
      setUploadDialogOpen(false);
      setSelectedFile(null);
      setUploadedBy("");
    },
    onError: () => {
      toast.error("Failed to upload attachment");
    },
  });

  // Mutation for deleting attachment
  const deleteAttachmentMutation = useMutation({
    mutationFn: ({ attachmentId, userId }: { attachmentId: number; userId: string }) =>
      ticketService.deleteAttachment(attachmentId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      toast.success("Attachment deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete attachment");
    },
  });

  const handleAssign = useCallback(() => {
    if (assignToUserId.trim() && id) {
      assignMutation.mutate({ id: Number(id), userId: assignToUserId });
    }
  }, [assignToUserId, id, assignMutation]);

  const handleDelete = useCallback(() => {
    if (id) {
      deleteMutation.mutate(Number(id));
    }
  }, [id, deleteMutation]);

  const handleUpload = useCallback(() => {
    if (selectedFile && uploadedBy.trim() && id) {
      uploadMutation.mutate({ ticketId: Number(id), file: selectedFile, uploadedBy });
    }
  }, [selectedFile, uploadedBy, id, uploadMutation]);

  const handleDownloadAttachment = useCallback(async (attachmentId: number, fileName: string) => {
    try {
      const blob = await ticketService.downloadAttachment(attachmentId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Download started");
    } catch (error) {
      toast.error("Failed to download attachment");
    }
  }, []);

  if (isLoading) {
    return <LoadingSpinner message="Loading ticket details..." />;
  }

  if (error || !ticket) {
    return (
      <ErrorMessage
        message="Failed to load ticket details. Please try again."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" size="icon" onClick={() => navigate("/tickets")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">Ticket #{ticket.id}</h1>
        </div>
        <Button variant="outline" onClick={() => navigate(`/tickets/${id}/edit`)}>
          <Edit className="mr-2 h-4 w-4" />
          Edit
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {!ticket.assignedToUserId && (
              <DropdownMenuItem onClick={() => setAssignDialogOpen(true)}>
                <UserPlus className="mr-2 h-4 w-4" />
                Assign Ticket
              </DropdownMenuItem>
            )}
            {ticket.assignedToUserId && (
              <DropdownMenuItem onClick={() => unassignMutation.mutate(Number(id))}>
                <UserMinus className="mr-2 h-4 w-4" />
                Unassign Ticket
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            {ticket.status !== TicketStatus.RESOLVED && (
              <DropdownMenuItem onClick={() => resolveMutation.mutate(Number(id))}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Mark as Resolved
              </DropdownMenuItem>
            )}
            {(ticket.status === TicketStatus.RESOLVED || ticket.status === TicketStatus.CLOSED) && (
              <DropdownMenuItem onClick={() => reopenMutation.mutate(Number(id))}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reopen Ticket
              </DropdownMenuItem>
            )}
            {ticket.status !== TicketStatus.CLOSED && (
              <DropdownMenuItem onClick={() => closeMutation.mutate(Number(id))}>
                <XCircle className="mr-2 h-4 w-4" />
                Close Ticket
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setDeleteDialogOpen(true)} className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Ticket
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-2xl">{ticket.title}</CardTitle>
                <CardDescription className="mt-2">
                  Created {format(new Date(ticket.createdAt), "PPpp")} • Updated{" "}
                  {format(new Date(ticket.updatedAt), "PPpp")}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Description</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {ticket.description || "No description provided"}
                </p>
              </div>
              {ticket.assignedToUserId && (
                <div>
                  <h3 className="text-sm font-medium mb-2">Assigned To</h3>
                  <p className="text-muted-foreground">{ticket.assignedToUserId}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Attachments</CardTitle>
              <Button size="sm" onClick={() => setUploadDialogOpen(true)}>
                <Upload className="mr-2 h-4 w-4" />
                Upload
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {ticket.attachments && ticket.attachments.length > 0 ? (
              <div className="space-y-2">
                {ticket.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Paperclip className="h-4 w-4 text-muted-foreground shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{attachment.fileName}</p>
                        <p className="text-sm text-muted-foreground">
                          {(attachment.fileSize / 1024).toFixed(2)} KB • Uploaded by{" "}
                          {attachment.uploadedBy} • {format(new Date(attachment.createdAt), "PP")}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownloadAttachment(attachment.id, attachment.fileName)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          deleteAttachmentMutation.mutate({
                            attachmentId: attachment.id,
                            userId: attachment.uploadedBy,
                          })
                        }
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No attachments</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Assign Dialog */}
      <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Ticket</DialogTitle>
            <DialogDescription>Assign this ticket to a user.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="assignTo">User ID</Label>
              <Input
                id="assignTo"
                value={assignToUserId}
                onChange={(e) => setAssignToUserId(e.target.value)}
                placeholder="Enter user ID"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAssign} disabled={!assignToUserId.trim()}>
              Assign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Attachment</DialogTitle>
            <DialogDescription>Upload a file to this ticket.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="file">File</Label>
              <Input
                id="file"
                type="file"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="uploadedBy">Uploaded By</Label>
              <Input
                id="uploadedBy"
                value={uploadedBy}
                onChange={(e) => setUploadedBy(e.target.value)}
                placeholder="Enter your user ID"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={!selectedFile || !uploadedBy.trim()}>
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Ticket</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this ticket? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TicketDetails;

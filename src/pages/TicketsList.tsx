import { useState, useCallback, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ticketService } from "@/services/ticketService";
import { authService } from "@/services/authService";
import { TicketFilters, TicketResponseDTO } from "@/types/ticket";
import TicketCard from "@/components/TicketCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, ChevronLeft, ChevronRight, LogIn, LogOut } from "lucide-react";

const TicketsList = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [filters, setFilters] = useState<TicketFilters>({
    page: 0,
    size: 10,
    sortBy: "id",
    sortDirection: "DESC",
  });

  // Check authentication status on component mount
  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
  }, []);

  // Using React Query for efficient data fetching with caching
  // Critical: Prevents unnecessary API calls when navigating back to this page
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["tickets", filters],
    queryFn: () => ticketService.getAllTickets(filters),
    staleTime: 30000, // Consider data fresh for 30 seconds
  });

  // Memoized to prevent recreation on every render
  const handleTicketClick = useCallback((ticket: TicketResponseDTO) => {
    navigate(`/tickets/${ticket.id}`);
  }, [navigate]);

  const handlePageChange = useCallback((newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
  }, []);

  const handleSortChange = useCallback((sortBy: string) => {
    setFilters((prev) => ({ ...prev, sortBy, page: 0 }));
  }, []);

  const handleSortDirectionChange = useCallback((sortDirection: "ASC" | "DESC") => {
    setFilters((prev) => ({ ...prev, sortDirection, page: 0 }));
  }, []);

  // Memoized pagination info to avoid recalculation
  const paginationInfo = useMemo(() => {
    if (!data) return null;
    return {
      currentPage: data.number + 1,
      totalPages: data.totalPages,
      totalElements: data.totalElements,
      hasNext: !data.last,
      hasPrevious: !data.first,
    };
  }, [data]);

  if (isLoading) {
    return <LoadingSpinner message="Loading tickets..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message="Failed to load tickets. Please try again."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Tickets</h1>
          <p className="text-muted-foreground mt-2">
            Manage and track all your support tickets
          </p>
        </div>
        <div className="flex gap-3">
          {isAuthenticated ? (
            <Button
              onClick={() => authService.logout()}
              variant="outline"
              size="lg"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          ) : (
            <Button
              onClick={() => authService.login()}
              variant="outline"
              size="lg"
            >
              <LogIn className="mr-2 h-4 w-4" />
              Login
            </Button>
          )}
          <Button onClick={() => navigate("/tickets/new")} size="lg">
            <Plus className="mr-2 h-4 w-4" />
            New Ticket
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Sort by:</label>
          <Select value={filters.sortBy} onValueChange={handleSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="id">ID</SelectItem>
              <SelectItem value="title">Title</SelectItem>
              <SelectItem value="status">Status</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
              <SelectItem value="createdAt">Created Date</SelectItem>
              <SelectItem value="updatedAt">Updated Date</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Order:</label>
          <Select
            value={filters.sortDirection}
            onValueChange={(value) => handleSortDirectionChange(value as "ASC" | "DESC")}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ASC">Ascending</SelectItem>
              <SelectItem value="DESC">Descending</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {data && data.content.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No tickets found</p>
          <Button onClick={() => navigate("/tickets/new")} className="mt-4">
            Create your first ticket
          </Button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {data?.content.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} onClick={handleTicketClick} />
            ))}
          </div>

          {paginationInfo && paginationInfo.totalPages > 1 && (
            <div className="flex items-center justify-between mt-8">
              <p className="text-sm text-muted-foreground">
                Showing page {paginationInfo.currentPage} of {paginationInfo.totalPages} (
                {paginationInfo.totalElements} total tickets)
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(filters.page! - 1)}
                  disabled={!paginationInfo.hasPrevious}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(filters.page! + 1)}
                  disabled={!paginationInfo.hasNext}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TicketsList;

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TicketResponseDTO } from "@/types/ticket";
import { formatDistanceToNow } from "date-fns";
import { Calendar, User, Paperclip } from "lucide-react";
import { memo } from "react";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

interface TicketCardProps {
  ticket: TicketResponseDTO;
  onClick?: (ticket: TicketResponseDTO) => void;
}

// Memoized to optimize list rendering performance
// Critical: Prevents re-rendering all cards when one card updates
const TicketCard = memo(({ ticket, onClick }: TicketCardProps) => {
  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={() => onClick?.(ticket)}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg truncate">
              #{ticket.id} {ticket.title}
            </CardTitle>
            <CardDescription className="line-clamp-2 mt-2">
              {ticket.description || "No description provided"}
            </CardDescription>
          </div>
          <div className="flex flex-col gap-2 shrink-0">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}</span>
          </div>
          {ticket.assignedToUserId && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{ticket.assignedToUserId}</span>
            </div>
          )}
          {ticket.attachments && ticket.attachments.length > 0 && (
            <div className="flex items-center gap-1">
              <Paperclip className="h-4 w-4" />
              <span>{ticket.attachments.length} attachment(s)</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
});

TicketCard.displayName = "TicketCard";

export default TicketCard;

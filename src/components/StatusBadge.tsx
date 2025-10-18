import { Badge } from "@/components/ui/badge";
import { TicketStatus } from "@/types/ticket";
import { memo } from "react";

interface StatusBadgeProps {
  status: TicketStatus;
}

// Memoized to prevent unnecessary re-renders when parent components update
const StatusBadge = memo(({ status }: StatusBadgeProps) => {
  const getStatusVariant = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN:
        return "default";
      case TicketStatus.IN_PROGRESS:
        return "secondary";
      case TicketStatus.RESOLVED:
        return "outline";
      case TicketStatus.CLOSED:
        return "outline";
      case TicketStatus.REOPENED:
        return "destructive";
      default:
        return "default";
    }
  };

  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN:
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      case TicketStatus.IN_PROGRESS:
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case TicketStatus.RESOLVED:
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case TicketStatus.CLOSED:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
      case TicketStatus.REOPENED:
        return "bg-orange-100 text-orange-800 hover:bg-orange-100";
      default:
        return "";
    }
  };

  return (
    <Badge variant={getStatusVariant(status)} className={getStatusColor(status)}>
      {status.replace("_", " ")}
    </Badge>
  );
});

StatusBadge.displayName = "StatusBadge";

export default StatusBadge;

import { Badge } from "@/components/ui/badge";
import { TicketPriority } from "@/types/ticket";
import { AlertCircle, AlertTriangle, Info, Flame } from "lucide-react";
import { memo } from "react";

interface PriorityBadgeProps {
  priority: TicketPriority;
  showIcon?: boolean;
}

// Memoized for performance - priority badges are rendered frequently in lists
const PriorityBadge = memo(({ priority, showIcon = true }: PriorityBadgeProps) => {
  const getPriorityConfig = (priority: TicketPriority) => {
    switch (priority) {
      case TicketPriority.LOW:
        return {
          color: "bg-gray-100 text-gray-800 hover:bg-gray-100",
          icon: Info,
        };
      case TicketPriority.MEDIUM:
        return {
          color: "bg-blue-100 text-blue-800 hover:bg-blue-100",
          icon: AlertCircle,
        };
      case TicketPriority.HIGH:
        return {
          color: "bg-orange-100 text-orange-800 hover:bg-orange-100",
          icon: AlertTriangle,
        };
      case TicketPriority.CRITICAL:
        return {
          color: "bg-red-100 text-red-800 hover:bg-red-100",
          icon: Flame,
        };
      default:
        return {
          color: "",
          icon: Info,
        };
    }
  };

  const config = getPriorityConfig(priority);
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.color} flex items-center gap-1`}>
      {showIcon && <Icon className="h-3 w-3" />}
      {priority}
    </Badge>
  );
});

PriorityBadge.displayName = "PriorityBadge";

export default PriorityBadge;

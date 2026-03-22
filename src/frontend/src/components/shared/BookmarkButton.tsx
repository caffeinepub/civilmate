import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck } from "lucide-react";

interface BookmarkButtonProps {
  isBookmarked: boolean;
  onToggle: () => void;
  size?: "sm" | "default";
  ocid?: string;
}

export function BookmarkButton({
  isBookmarked,
  onToggle,
  size = "sm",
  ocid = "bookmark.toggle",
}: BookmarkButtonProps) {
  return (
    <Button
      data-ocid={ocid}
      variant="ghost"
      size={size === "sm" ? "icon" : "icon"}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={[
        "h-7 w-7 transition-colors",
        isBookmarked
          ? "text-teal hover:text-teal/80"
          : "text-muted-foreground hover:text-foreground",
      ].join(" ")}
      aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
    >
      {isBookmarked ? (
        <BookmarkCheck className="h-3.5 w-3.5" />
      ) : (
        <Bookmark className="h-3.5 w-3.5" />
      )}
    </Button>
  );
}

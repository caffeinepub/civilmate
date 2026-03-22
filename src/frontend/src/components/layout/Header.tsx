import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Bookmark, Search } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  bookmarkCount: number;
  pageTitle: string;
}

export function Header({
  searchQuery,
  onSearchChange,
  bookmarkCount,
  pageTitle,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-4 px-6 h-14">
        {/* Page title (hidden on mobile, sidebar shows branding) */}
        <span className="hidden lg:block text-sm font-medium text-muted-foreground min-w-[120px]">
          {pageTitle}
        </span>

        {/* Search */}
        <div className="flex-1 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              data-ocid="header.search_input"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tools, calculations, standards…"
              className="pl-8 h-8 text-sm bg-muted/50 border-border rounded-full focus-visible:ring-1 focus-visible:ring-teal"
            />
          </div>
        </div>

        {/* Bookmark count */}
        <div className="flex items-center gap-1.5 text-muted-foreground shrink-0">
          <Bookmark className="h-4 w-4" />
          {bookmarkCount > 0 && (
            <Badge className="h-5 px-1.5 text-xs bg-teal/20 text-teal border-teal/30">
              {bookmarkCount}
            </Badge>
          )}
        </div>
      </div>
    </header>
  );
}

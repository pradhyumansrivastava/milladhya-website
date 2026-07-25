import Link from "next/link";
import { cn } from "@/lib/utils";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        href="/admin"
        className="text-sm font-medium transition-colors hover:text-green-500"
      >
        Overview
      </Link>
      <Link
        href="/admin/products"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-green-500"
      >
        Products
      </Link>
      <Link
        href="/admin/orders"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-green-500"
      >
        Orders
      </Link>
      <Link
        href="/admin/settings"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-green-500"
      >
        Settings
      </Link>
    </nav>
  );
}

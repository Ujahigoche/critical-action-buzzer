import { Button } from "@/components/ui/button";
import {
  TriangleAlert,
  // Users
} from "lucide-react";
import { Link } from "react-router";
// import { Link } from "react-router";

export default function DashboardPage() {
  return (
    <main className="flex h-[calc(100%-6rem)] justify-center items-center font-poppins text-lg">
      <section className="flex gap-13  ">
        {/* <Button variant={"actionButtons"} size={"actionButtons"} asChild>
          <Link to={"/teamsForm"}>
            <Users />
            Teams Channel
          </Link>
        </Button> */}
        <Button variant={"actionButtons"} size={"actionButtons"} asChild>
          <Link to={"/panicForm"}>
            <TriangleAlert />
            PANIC
          </Link>
        </Button>
      </section>
    </main>
  );
}

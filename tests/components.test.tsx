// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ReportsList, StatusBadge } from "@/components/workspace-views";
import { createSeed } from "@/lib/seed";
describe("report views", () => {
  it("renders status and filters reports by search", () => {
    render(<><StatusBadge status="Resolved"/><ReportsList complaints={createSeed().complaints} title="Reports" subtitle="Sample reports"/></>);
    expect(screen.getAllByText("Resolved").length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText("Search reports"), {target:{value:"Pothole near MG Road"}});
    expect(screen.getByText("Pothole near MG Road junction")).toBeInTheDocument();
    expect(screen.queryByText("Overflowing waste bins")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Search reports"), {target:{value:"no matching report"}});
    expect(screen.getByText("No reports match your filters.")).toBeInTheDocument();
  });
});

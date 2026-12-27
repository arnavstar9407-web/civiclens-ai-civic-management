import { categories, categoryDepartment, type Complaint, type WorkspaceData, type Status, type Severity } from "./domain";

const examples = [
  ["Pothole near MG Road junction", "Deep potholes are slowing traffic near the junction.", "MG Road, Bengaluru", 12.9756, 77.6069],
  ["Overflowing waste bins", "Waste bins have been overflowing since yesterday.", "Indiranagar, Bengaluru", 12.9784, 77.6408],
  ["Water pipe leakage", "Water is collecting along the roadside from a leaking pipe.", "Richmond Town, Bengaluru", 12.9634, 77.5986],
  ["Streetlight out on 12th Main", "Two streetlights are not working after sunset.", "12th Main, Bengaluru", 12.9719, 77.6444],
  ["Blocked roadside drain", "The drain is blocked and rainwater is pooling on the road.", "Shivajinagar, Bengaluru", 12.9821, 77.6052],
  ["Damaged park bench", "A public bench has a broken seat in the park.", "Cubbon Park, Bengaluru", 12.9763, 77.5929],
  ["Uneven road surface", "The road surface has broken near the bus stop.", "Ulsoor, Bengaluru", 12.9813, 77.6271],
  ["Litter near bus shelter", "Litter has accumulated around the bus shelter.", "Residency Road, Bengaluru", 12.9708, 77.6062],
  ["Leaking public tap", "The public tap is leaking continuously.", "Malleshwaram, Bengaluru", 13.0031, 77.5643],
  ["Flickering streetlight", "The streetlight flickers throughout the evening.", "Jayanagar, Bengaluru", 12.925, 77.5938],
  ["Drain overflow", "The storm drain is overflowing onto the footpath.", "Basavanagudi, Bengaluru", 12.9421, 77.5751],
  ["Broken public sign", "A public information sign has come loose.", "Vasanth Nagar, Bengaluru", 12.9904, 77.5924]
] as const;

export function createSeed(now = new Date()): WorkspaceData {
  const complaints: Complaint[] = examples.map((e, i) => {
    const date = new Date(now.getTime() - (i * 5 + 1) * 86400000).toISOString();
    const status: Status = (["Pending", "In progress", "Resolved", "In progress", "Pending", "Resolved"] as const)[i % 6];
    const severity: Severity = (["High", "Medium", "High", "Low"] as const)[i % 4];
    const category = categories[i % 6];
    return {
      id: `CL-${String(1001 + i)}`, title: e[0], description: e[1], location: e[2],
      latitude: e[3], longitude: e[4], category, severity, status,
      department: categoryDepartment[category], reporter: i % 3 === 0 || i === 2 ? "Demo citizen" : ["Asha Rao", "Rahul Mehta", "Meera Shah"][i % 3],
      createdAt: date, history: [{ status: "Pending", at: date, note: "Report submitted" },
        ...(status === "Pending" ? [] : [{ status, at: new Date(new Date(date).getTime() + 3600000).toISOString(), note: "Department update" }])]
    };
  });
  return { version: 1, complaints, notices: [{ id: "seed-notice", complaintId: complaints[0].id, message: "Your report was submitted.", at: complaints[0].createdAt, read: false }] };
}

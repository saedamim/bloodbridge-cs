import { API_URL } from "@/lib/api";
import type { Donor, Paginated } from "@/lib/types";

type Criteria = { bloodGroup: string; district: string; upazila: string };

const PAGE_SIZE = 50; // the server's maximum
const MAX_PAGES = 10; // at most 500 donors in one file

/** Loads every page of a search (not just the one on screen). */
async function fetchAll(criteria: Criteria): Promise<{ donors: Donor[]; total: number }> {
  const donors: Donor[] = [];
  let total = 0;
  for (let page = 1; page <= MAX_PAGES; page++) {
    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    for (const [key, value] of Object.entries(criteria)) if (value) query.set(key, value);
    const res = await fetch(`${API_URL}/api/donors/search?${query}`);
    const body: Paginated<Donor> | { message?: string } | null = await res.json().catch(() => null);
    if (!res.ok || !body || !("items" in body)) {
      throw new Error((body && "message" in body && body.message) || "Could not load the donors");
    }
    donors.push(...body.items);
    total = body.total;
    if (page >= body.pages) break;
  }
  return { donors, total };
}

/** Builds and downloads a PDF listing the donors found by a search. */
export async function downloadDonorsPdf(criteria: Criteria) {
  const [{ donors, total }, { jsPDF }, { default: autoTable }] = await Promise.all([
    fetchAll(criteria),
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF();
  const filters = [
    criteria.bloodGroup && `Blood group: ${criteria.bloodGroup}`,
    criteria.district && `District: ${criteria.district}`,
    criteria.upazila && `Upazila: ${criteria.upazila}`,
  ].filter(Boolean);

  doc.setFontSize(18);
  doc.text("BloodBridge - Donor search results", 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(90);
  doc.text(filters.join("   |   "), 14, 25);
  const shown = donors.length < total ? ` (first ${donors.length} of ${total})` : "";
  doc.text(`${total} donor${total === 1 ? "" : "s"} found${shown}`, 14, 31);

  autoTable(doc, {
    startY: 37,
    head: [["#", "Name", "Blood group", "Upazila", "District"]],
    body: donors.map((d, i) => [String(i + 1), d.name, d.bloodGroup, d.upazila, d.district]),
    headStyles: { fillColor: [178, 34, 52] },
    styles: { fontSize: 10 },
  });

  const stamp = new Date().toISOString().slice(0, 10);
  doc.save(`bloodbridge-donors-${stamp}.pdf`);
}

import { clone, createCollection, wait } from "./mockStore";
import { districts, msmeUnits } from "./mockData";

const units = createCollection(msmeUnits);

// Rows produced by a "previewed" Excel upload, held until the user confirms the import.
const pendingImports = new Map();
let importCounter = 1;

const importedUnit = (n) => ({
  unitName: `Imported Unit ${n}`,
  district: districts[n % districts.length].districtName,
  activityType: "Manufacturing",
  productType: "Mixed goods",
  udyamRegistrationNo: `UDYAM-UP-99-${String(2000000 + n).slice(0, 7)}`,
  proprietorName: `Proprietor ${n}`,
  gender: n % 2 ? "Male" : "Female",
  location: "Industrial Area",
  email: `imported${n}@example.com`,
  phone: `98${String(10000000 + n).slice(0, 8)}`,
  quantityProduced: "500 Kg",
  investment: "10 Lakh",
  annualTurnover: "25 Lakh",
  industryType: "Micro",
  maleEmployees: 6,
  femaleEmployees: 3,
  sector: "Textile",
  licenseNo: `LIC/2026/${3000 + n}`,
  gstNo: `09ABCDE${2000 + n}F1Z5`,
  status: "ACTIVE",
  remarks: "Imported from Excel",
});

const MsmeUnitAPI = {
  getAllUnits: (page = 0, size = 10) => {
    const all = units.all();
    const start = page * size;
    return wait({
      content: all.slice(start, start + size),
      totalPages: Math.max(1, Math.ceil(all.length / size)),
      totalElements: all.length,
    });
  },
  getAllDistricts: () => wait(clone(districts)),
  createUnit: (payload) => wait(units.add(payload)),
  updateUnit: (id, payload) => wait(units.update(id, payload)),
  deleteUnit: (id) => wait(units.remove(id)),

  // The uploaded workbook is not parsed in the static build; a small sample batch is previewed instead.
  previewImport: () => {
    const importId = `import-${importCounter++}`;
    const rows = Array.from({ length: 5 }, (_, i) => importedUnit(i + 1));
    pendingImports.set(importId, rows);
    return wait({ importId, totalRows: 6, validRows: rows.length, invalidRows: 1 });
  },
  confirmImport: (importId) => {
    const rows = pendingImports.get(importId) || [];
    rows.forEach((row) => units.add(row));
    pendingImports.delete(importId);
    return wait({ importedRows: rows.length });
  },
};

export default MsmeUnitAPI;

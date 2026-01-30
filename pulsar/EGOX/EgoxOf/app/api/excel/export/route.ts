import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { ExcelExportTypes } from "~/config/types";

const PAGE_SIZE = 999999;

// Helper function to exclude specific columns
const excludeColumns = (data: any[], columnsToExclude: string[]) => {
  return data.map((item) => {
    const newItem = { ...item };
    columnsToExclude.forEach((column) => delete newItem[column]);
    return newItem;
  });
};

export async function POST(req: NextRequest) {
  const {
    type,
    data,
    login,
  }: { type: ExcelExportTypes; token: string; data: any[]; login?: string } =
    await req.json();

  if (type === "businesses") {
    try {
      const columnsToExclude = [
        "id",
        "email",
        "whatsapp",
        "lat",
        "lon",
        "clusterId",
      ];

      const filteredData = excludeColumns(data, columnsToExclude); // Exclude unwanted columns

      const tableName = "Egox-acteurs-economiques";
      const workSheet = XLSX.utils.json_to_sheet(filteredData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, workSheet, "Acteurs Economiques");

      // Write the workbook to binary data
      const buf = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

      // Convert to Blob for correct handling of binary data
      const blob = new Blob([buf], { type: "application/vnd.ms-excel" });

      return new NextResponse(blob, {
        status: 201,
        headers: {
          "Content-Disposition": `attachment; filename=${tableName}.xlsx`,
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        return new NextResponse(error.message, { status: 500 });
      }
      return new NextResponse("Internal server error", { status: 500 });
    }
  }

  if (type === "business-transactions-paid") {
    if (!login) {
      return new NextResponse("Missing login", { status: 400 });
    }

    try {
      const columnsToExclude = ["id", "photo"];

      const filteredData = excludeColumns(data, columnsToExclude); // Exclude unwanted columns

      const tableName = `Egox-collectes-payees-acteur-${login}`;
      const workSheet = XLSX.utils.json_to_sheet(filteredData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(
        workbook,
        workSheet,
        `Collecte Acteur - ${login}`
      );

      // Write the workbook to binary data
      const buf = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

      // Convert to Blob for correct handling of binary data
      const blob = new Blob([buf], { type: "application/vnd.ms-excel" });

      return new NextResponse(blob, {
        status: 201,
        headers: {
          "Content-Disposition": `attachment; filename=${tableName}.xlsx`,
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        return new NextResponse(error.message, { status: 500 });
      }
      return new NextResponse("Internal server error", { status: 500 });
    }
  }

  if (type === "business-transactions-waiting") {
    if (!login) {
      return new NextResponse("Missing login", { status: 400 });
    }

    try {
      const columnsToExclude = ["id", "photo"];

      const filteredData = excludeColumns(data, columnsToExclude); // Exclude unwanted columns

      const tableName = `Egox-collectes-attente-acteur-${login}`;
      const workSheet = XLSX.utils.json_to_sheet(filteredData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(
        workbook,
        workSheet,
        `Collecte Acteur - ${login}`
      );

      // Write the workbook to binary data
      const buf = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

      // Convert to Blob for correct handling of binary data
      const blob = new Blob([buf], { type: "application/vnd.ms-excel" });

      return new NextResponse(blob, {
        status: 201,
        headers: {
          "Content-Disposition": `attachment; filename=${tableName}.xlsx`,
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        return new NextResponse(error.message, { status: 500 });
      }
      return new NextResponse("Internal server error", { status: 500 });
    }
  }

  if (type === "agent-transactions") {
    if (!login) {
      return new NextResponse("Missing login", { status: 400 });
    }

    try {
      const columnsToExclude = ["id", "photo"];

      const filteredData = excludeColumns(data, columnsToExclude); // Exclude unwanted columns

      const tableName = `Egox-collectes-agent-${login}`;
      const workSheet = XLSX.utils.json_to_sheet(filteredData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(
        workbook,
        workSheet,
        `Collecte Agent - ${login}`
      );

      // Write the workbook to binary data
      const buf = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

      // Convert to Blob for correct handling of binary data
      const blob = new Blob([buf], { type: "application/vnd.ms-excel" });

      return new NextResponse(blob, {
        status: 201,
        headers: {
          "Content-Disposition": `attachment; filename=${tableName}.xlsx`,
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        return new NextResponse(error.message, { status: 500 });
      }
      return new NextResponse("Internal server error", { status: 500 });
    }
  }

  if (type === "taxes") {
    try {
      const columnsToExclude = ["id", "photo"];

      const filteredData = excludeColumns(data, columnsToExclude); // Exclude unwanted columns

      const tableName = "Egox-impots-collectes";
      const workSheet = XLSX.utils.json_to_sheet(filteredData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, workSheet, "Impots Collectes");

      // Write the workbook to binary data
      const buf = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

      // Convert to Blob for correct handling of binary data
      const blob = new Blob([buf], { type: "application/vnd.ms-excel" });

      return new NextResponse(blob, {
        status: 201,
        headers: {
          "Content-Disposition": `attachment; filename=${tableName}.xlsx`,
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        return new NextResponse(error.message, { status: 500 });
      }
      return new NextResponse("Internal server error", { status: 500 });
    }
  }

  if (type === "agents") {
    try {
      const columnsToExclude = ["id"];

      const filteredData = excludeColumns(data, columnsToExclude); // Exclude unwanted columns

      const tableName = "Egox-agents-commune";
      const workSheet = XLSX.utils.json_to_sheet(filteredData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, workSheet, "Liste Agents");

      // Write the workbook to binary data
      const buf = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

      // Convert to Blob for correct handling of binary data
      const blob = new Blob([buf], { type: "application/vnd.ms-excel" });

      return new NextResponse(blob, {
        status: 201,
        headers: {
          "Content-Disposition": `attachment; filename=${tableName}.xlsx`,
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        return new NextResponse(error.message, { status: 500 });
      }
      return new NextResponse("Internal server error", { status: 500 });
    }
  }
}

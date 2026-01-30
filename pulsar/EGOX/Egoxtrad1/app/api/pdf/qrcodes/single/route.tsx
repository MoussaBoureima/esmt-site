import {
  Document,
  Image,
  Page,
  renderToStream,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { NextRequest, NextResponse } from "next/server";
import { QRCode } from "~/config/types";
import { getQrCode } from "~/lib/utils";

export async function POST(req: NextRequest) {
  const { locality, data }: { locality: string; data: QRCode } =
    await req.json();

  if (!locality) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  if (!data) {
    return NextResponse.json({ error: "No data provided" }, { status: 400 });
  }

  const code = await getQrCode(data.qrCode);

  if (!code) {
    return NextResponse.json(
      { error: "Couldn't retrieve QR code" },
      { status: 404 }
    );
  }

  // Define styles for your PDF
  const styles = StyleSheet.create({
    page: {
      padding: 20,
      fontFamily: "Helvetica",
    },
    header: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "2 solid black",
      paddingBottom: 10,
      marginBottom: 20,
    },
    logo: {
      width: 100,
      height: "auto",
    },
    textPrimary: {
      color: "#0404FB", // Replace with your desired primary color
      fontWeight: "bold",
    },
    gridContainer: {
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
      marginTop: 10,
    },
    gridItem: {
      width: "48%", // Ensures two items per row with some spacing
      marginBottom: 10,
      padding: 10,
      border: "1 solid #ddd",
      backgroundColor: "#f9f9f9",
    },
    titleContainer: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      gap: 4,
    },
    image: {
      width: "100%",
      height: "auto",
      aspectRatio: 1,
      marginBottom: 10,
      border: "2 solid black",
    },
    title: {
      fontSize: 16,
      color: "#0404FB",
      fontWeight: "bold",
      marginBottom: 5,
    },
    info: {
      fontSize: 12,
      marginVertical: 2,
    },
  });
  //   Create the PDF
  const CommunePDF = ({
    locality,
    code,
  }: {
    locality: string;
    code: string;
  }) => (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Section */}
        <View style={styles.header}>
          <Image
            src={"https://i.ibb.co/qnnJSd6/full-logo.png"}
            style={styles.logo}
          />
          <Text style={styles.textPrimary}>Commune de {locality}</Text>
          <Text>Egox</Text>
        </View>

        {/* Grid Section */}
        <View style={styles.gridContainer}>
          <View style={styles.gridItem}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Commune de {locality}</Text>
              <Image src={code} style={styles.image} />
            </View>

            <View>
              <Text style={styles.info}>Prénom: {data.firstName}</Text>
              <Text style={styles.info}>Nom: {data.lastName}</Text>
              <Text style={styles.info}>Tel: {data.phone}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );

  const stream = await renderToStream(
    <CommunePDF locality={locality} code={code} />
  );

  return new NextResponse(stream as unknown as ReadableStream, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=Commune.pdf", // Optional: triggers download
    },
  });
}

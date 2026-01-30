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
import { generateMultiCode } from "~/lib/utils";

{
  /* <a href="https://ibb.co/dccmTrZ"><img src="https://i.ibb.co/qnnJSd6/full-logo.png" alt="full-logo" border="0"></a> */
}

export async function POST(req: NextRequest) {
  const { locality, number }: { locality: string; number: number } =
    await req.json();

  if (!number || !locality) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  if (isNaN(Number(number))) {
    return NextResponse.json({ error: "Invalid number" }, { status: 400 });
  }

  const codes = await generateMultiCode(Number(number));

  // Define styles for your PDF
  const styles = StyleSheet.create({
    page: {
      padding: 20,
      fontFamily: "Helvetica",
    },
    header: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100%",
      textAlign: "center",
    },
    headerContent: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: 15,
    },
    logo: {
      width: 300,
      height: "auto",
    },
    textPrimary: {
      color: "#0404FB",
      fontSize: 24,
      fontWeight: "black",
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
      breakInside: "avoid", // Prevents breaking across pages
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
      width: "55%",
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

  // Create the PDF
  const CommunePDF = ({
    locality,
    codes,
  }: {
    locality: string;
    codes: string[];
  }) => (
    <Document>
      {/* Guard Page */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Image
              src={"https://i.ibb.co/qnnJSd6/full-logo.png"}
              style={styles.logo}
            />
            <Text style={styles.textPrimary}>Commune de {locality}</Text>
            <Text>Egox</Text>
          </View>
        </View>
      </Page>

      {/* QR Code Pages */}
      <Page size="A4" style={styles.page}>
        <View style={styles.gridContainer}>
          {codes.map((code, index) => (
            <View key={index} style={styles.gridItem}>
              <View style={styles.titleContainer}>
                <Text style={styles.title}>Commune de {locality}</Text>
                <Image src={code} style={styles.image} />
              </View>
              <View>
                <Text style={styles.info}>Prénom:</Text>
                <Text style={styles.info}>Nom:</Text>
                <Text style={styles.info}>Tel:</Text>
              </View>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );

  const stream = await renderToStream(
    <CommunePDF locality={locality} codes={codes} />
  );

  return new NextResponse(stream as unknown as ReadableStream, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=Commune.pdf", // Optional: triggers download
    },
  });
}

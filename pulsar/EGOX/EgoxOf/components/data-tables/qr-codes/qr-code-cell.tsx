"use client";

import React from "react";
import Lightbox from "~/components/lightbox";
import { getQrCode } from "~/lib/utils";

type QRCodeCellProps = { qrCode: string };

const QRCodeCell: React.FC<QRCodeCellProps> = ({ qrCode }) => {
  const [code, setCode] = React.useState<string | undefined>("");

  React.useEffect(() => {
    const fetchQrCode = async () => {
      const url = await getQrCode(qrCode);
      if (url) {
        setCode(url);
      }
    };

    fetchQrCode();
  }, [qrCode]);

  if (!code) {
    return <span>N/A</span>;
  }

  return <Lightbox imageSrc={code} altText="qr-code" className="size-16" />;
};

export default QRCodeCell;

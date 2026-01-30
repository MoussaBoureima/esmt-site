"use client";

import React from "react";
import { qrCodesColumns } from "~/components/data-tables/qr-codes/qr-codes-column";
import { QRCodesTable } from "~/components/data-tables/qr-codes/qr-codes-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useGetLocality, useGetQrCodes } from "~/hooks/queries";

type QRCodesPageProps = {};

const QRCodesPage: React.FC<QRCodesPageProps> = ({}) => {
  const { data: codes } = useGetQrCodes();
  const { data: locality } = useGetLocality();

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Liste des QR codes" />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {codes && locality ? (
            <QRCodesTable
              columns={qrCodesColumns}
              data={codes.data}
              totalItems={codes.totalItems}
              locality={locality.name}
            />
          ) : (
            <div className="w-full h-[50dvh] flex items-center justify-center">
              <IsLoading />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRCodesPage;

import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumb } from "uper-ui/breadcrumb";
import { Button } from "uper-ui/button";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "uper-ui/dropdown";
import { CaretDownIcon, NoteIcon } from "uper-ui/icon";
import { Pagination } from "uper-ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "uper-ui/table";
import { Tag } from "uper-ui/tags";
import { Typography } from "uper-ui/typography";

const academicPeriodOptions = [
  { label: "2025-Ganjil", value: "2025-ganjil" },
  { label: "2025-Genap", value: "2025-genap" },
  { label: "2025-Pendek", value: "2025-pendek" },
  { label: "2024-Ganjil", value: "2024-ganjil" },
  { label: "2024-Genap", value: "2024-genap" },
  { label: "2024-Pendek", value: "2024-pendek" },
  { label: "2023-Ganjil", value: "2023-ganjil" },
  { label: "2023-Genap", value: "2023-genap" },
  { label: "2023-Pendek", value: "2023-pendek" },
];

export const examQuestionData = [
  {
    id: "1",
    examTitle: "Aljabar Linear dan Aplikasinya",
    type: "UTS",
    description: "Draft",
    status: "Reviewed",
  },
  {
    id: "2",
    examTitle: "Berpikir Komputasi",
    type: "UTS",
    description: "Draft",
    status: "Reviewed",
  },
  {
    id: "3",
    examTitle: "Organisasi dan Arsitektur Komputer",
    type: "UTS",
    description: "Draft",
    status: "Reviewed",
  },
  {
    id: "4",
    examTitle: "Pengantar Sains Data",
    type: "UTS",
    description: "Draft",
    status: "Assigned",
  },
  {
    id: "5",
    examTitle: "Pengantar Teknologi Informasi",
    type: "UAS",
    description: "Draft",
    status: "Reviewed",
  },
  {
    id: "6",
    examTitle: "Pengantar Teknologi Informasi",
    type: "UAS",
    description: "Revisi",
    status: "Reviewed",
  },
];

export function ExamReviewView() {
  // pemrosesan data dari backend dan logicnya untuk halaman ini

  const [selectedAcademicPeriod, setSelectedAcademicPeriod] = useState(
    "-Pilih Periode Akademik-"
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  return (
    <div className="flex flex-col gap-7 py-5">
      <div>
        <Breadcrumb
          items={[
            { href: "/", label: "Beranda" },
            { label: "Tinjau Soal Ujian" },
          ]}
          onItemClick={() => {}}
        />
      </div>
      <div className="flex items-center justify-between">
        <Typography variant="h6">Tinjau Soal Ujian</Typography>
      </div>
      <div className="flex flex-col gap-6 rounded-lg border border-[#d9d9d9] bg-white p-6">
        {/* Filter Section */}
        <div className="flex flex-col gap-4">
          {/* DropDown Periode Akademik */}
          <div className="flex items-center">
            <div className="shrink-0 basis-1/5">
              <Typography variant="body-small-bold">
                Periode Akademik
              </Typography>
            </div>

            <div className="flex-1 basis-3/5">
              <Dropdown>
                <DropdownTrigger className="w-full">
                  <Button variant="outline" className="w-full justify-between">
                    {selectedAcademicPeriod}
                    <CaretDownIcon />
                  </Button>
                </DropdownTrigger>
                <DropdownContent align="end" className="w-fit">
                  {academicPeriodOptions.map((option) => (
                    <DropdownItem
                      key={option.value}
                      onSelect={() => setSelectedAcademicPeriod(option.label)}
                      className="hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground"
                    >
                      {option.label}
                    </DropdownItem>
                  ))}
                </DropdownContent>
              </Dropdown>
            </div>
            <div className="basis-1/5 pl-5">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                disabled={
                  !selectedAcademicPeriod ||
                  selectedAcademicPeriod === "-Pilih Periode Akademik-"
                }
              >
                Filter
              </Button>
            </div>
          </div>
        </div>
        {/* Table Section */}
        <Table className="[&_td]:border-r [&_td]:border-border [&_td:last-child]:border-r-0 [&_th]:border-r [&_th]:border-border [&_th:last-child]:border-r-0">
          <TableHeader className="bg-border">
            <TableRow>
              <TableHead>Soal Ujian</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tinjau</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {examQuestionData.map((item, index) => (
              <TableRow
                key={item.id}
                className={index % 2 === 0 ? "bg-white" : "bg-muted"}
              >
                <TableCell>{item.examTitle}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>
                  <Tag
                    color={item.status === "Reviewed" ? "green" : "yellow"}
                    size="lg"
                    type="filled"
                  >
                    {item.status}
                  </Tag>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="md"
                    asChild
                    className="text-blue-500"
                  >
                    <Link to="/exam-review/$id" params={{ id: item.id }}>
                      <NoteIcon className="size-4" />
                      Tinjau
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={322}
        totalItems={30}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}

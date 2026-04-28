import { useNavigate, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumb } from "uper-ui/breadcrumb";
import { Button } from "uper-ui/button";
import { Callout } from "uper-ui/callout";
import { Card, CardContent } from "uper-ui/card";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "uper-ui/dialog";
import { ArrowLeftIcon, InfoIcon } from "uper-ui/icon";
import { RadioGroup, RadioGroupItem } from "uper-ui/radio";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "uper-ui/table";
import { Textarea } from "uper-ui/textarea";
import { toast } from "uper-ui/toast";

import { Typography } from "uper-ui/typography";

export function SelectedExamReviewView() {
  const navigate = useNavigate();
  // TODO: enhancement consume data from backend
  const { id: _id } = useParams({ from: "/_layout/exam-review/$id" });

  const namaSoalLabel = "$(NamaSoal)";

  // Mock data sementara untuk slicing UI
  const info = {
    semester: "2023 - Genap",
    tahunAjaran: "2023/2024",
    tanggalPenyimpanan: "19 April 2024",
    mataKuliah: "Pengantar Teknologi Informatika",
    dokumenSoalDireviewLabel: "Draft Dokumen Soal",
    koordinatorDosen: "Muhamad Koyimatu",
    jenisSoal: "UTS",
    peninjau: "Ade Irawan & Ariana Yunita",
    kodeMataKuliah: "62065",
    dokumenRps: "-",
  };

  const [answers, setAnswers] = useState<Partial<Record<number, string>>>({});
  const [comment, setComment] = useState("");

  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [openSaveDialog, setOpenSaveDialog] = useState(false);

  const TOTAL_QUESTIONS = 5;
  const MIN_COMMENT_LENGTH = 15;

  const allAnswered = Array.from(
    { length: TOTAL_QUESTIONS },
    (_, i) => i + 1
  ).every((n) => Boolean(answers[n]));

  const commentLength = comment.trim().length;
  const commentValid = commentLength >= MIN_COMMENT_LENGTH;

  const formReady = allAnswered && commentValid;

  const clearIfSame = (questionNo: number, optionValue: string) => {
    return (e: React.MouseEvent) => {
      if ((answers[questionNo] ?? "") !== optionValue) return;

      e.preventDefault();
      setAnswers((prev) => {
        const next = { ...prev };
        delete next[questionNo];
        return next;
      });
    };
  };

  return (
    <div className="flex flex-col gap-5 py-5">
      <Breadcrumb
        items={[
          { href: "/", label: "Beranda" },
          { href: "/exam-review", label: "Tinjau Soal Ujian" },
          { label: `Tinjau Soal Ujian ${namaSoalLabel}` },
        ]}
        onItemClick={() => {}}
      />

      <Typography variant="h6">{`Tinjau Soal Ujian ${namaSoalLabel}`}</Typography>

      <Button
        variant="tertiary"
        className="w-fit"
        onClick={() => navigate({ to: "/exam-review" })}
      >
        <ArrowLeftIcon className="size-4" color="red" />
        Tinjau Soal Ujian
      </Button>

      {/* Content Section */}
      <div className="flex flex-col gap-6 rounded-lg border border-gray-400 bg-white p-6">
        <div className="flex flex-row items-center gap-2">
          <Typography variant="body-medium-bold">
            {`Tinjau Soal Ujian ${namaSoalLabel}`}
          </Typography>
        </div>

        {/* Information Section */}
        <Card className="w-full bg-gray-50" elevation="low">
          <CardContent className="p-5">
            <div className="grid grid-cols-2 gap-x-16 gap-y-3">
              {/* Left column */}
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Semester</Typography>
                  <Typography variant="body-small-bold">
                    {info.semester}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Tahun Ajaran</Typography>
                  <Typography variant="body-small-bold">
                    {info.tahunAjaran}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">
                    Tanggal Penyimpanan
                  </Typography>
                  <Typography variant="body-small-bold">
                    {info.tanggalPenyimpanan}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Mata Kuliah</Typography>
                  <Typography variant="body-small-bold">
                    {info.mataKuliah}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">
                    Dokumen Soal Direview
                  </Typography>
                  <a
                    href="#"
                    className="text-sm font-semibold text-blue-500 hover:underline"
                    onClick={(e) => e.preventDefault()}
                  >
                    {info.dokumenSoalDireviewLabel}
                  </a>
                </div>
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">
                    Koordinator / Dosen
                  </Typography>
                  <Typography variant="body-small-bold">
                    {info.koordinatorDosen}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Jenis Soal</Typography>
                  <Typography variant="body-small-bold">
                    {info.jenisSoal}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Peninjau</Typography>
                  <Typography variant="body-small-bold">
                    {info.peninjau}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Kode Mata Kuliah</Typography>
                  <Typography variant="body-small-bold">
                    {info.kodeMataKuliah}
                  </Typography>
                </div>

                <div className="grid grid-cols-[180px_1fr] items-center">
                  <Typography variant="body-small">Dokumen RPS</Typography>
                  <Typography variant="body-small-bold">
                    {info.dokumenRps}
                  </Typography>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Callout
          variant="red"
          showClose={false}
          message={
            <span>
              <span className="font-semibold">Catatan!</span>
              <br />
              Anda harus mengisi <span className="font-semibold">
                survey
              </span>{" "}
              dan <span className="font-semibold">saran</span> dengan lengkap
              untuk semua pertanyaan.
            </span>
          }
        />
        {/* Survey Table (sesuai Figma) */}
        <Table className="[&_td]:border-r [&_td]:border-border [&_td:last-child]:border-r-0 [&_th]:border-r [&_th]:border-border [&_th:last-child]:border-r-0">
          <TableHeader className="bg-border">
            <TableRow className="h-16">
              <TableHead className="w-12">No</TableHead>
              <TableHead>Analisis</TableHead>
              <TableHead className="w-[260px] text-center">Tinjau</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {/* 1 */}
            <TableRow className="h-16">
              <TableCell>1</TableCell>
              <TableCell className="text-sm">
                Alokasi waktu yang diberikan untuk penyesuaian soal ujian
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <RadioGroup
                    value={answers[1] ?? ""}
                    onValueChange={(v) =>
                      setAnswers((prev) => ({ ...prev, 1: v }))
                    }
                    className="!flex-row !items-center !justify-center gap-6"
                  >
                    <RadioGroupItem
                      value="kurang"
                      label="Kurang"
                      onClick={clearIfSame(1, "kurang")}
                    />
                    <RadioGroupItem
                      value="cukup"
                      label="Cukup"
                      onClick={clearIfSame(1, "cukup")}
                    />
                    <RadioGroupItem
                      value="lebih"
                      label="Lebih"
                      onClick={clearIfSame(1, "lebih")}
                    />
                  </RadioGroup>
                </div>
              </TableCell>
            </TableRow>

            {/* 2 */}
            <TableRow className="h-16 bg-muted">
              <TableCell>2</TableCell>
              <TableCell className="text-sm">
                Kesesuaian soal dengan CPL dan CPMK di RPS
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <RadioGroup
                    value={answers[2] ?? ""}
                    onValueChange={(v) =>
                      setAnswers((prev) => ({ ...prev, 2: v }))
                    }
                    className="!flex-row !items-center !justify-center gap-8"
                  >
                    <RadioGroupItem
                      value="ya"
                      label="Ya"
                      onClick={clearIfSame(2, "ya")}
                    />
                    <RadioGroupItem
                      value="tidak"
                      label="Tidak"
                      onClick={clearIfSame(2, "tidak")}
                    />
                  </RadioGroup>
                </div>
              </TableCell>
            </TableRow>

            {/* 3 */}
            <TableRow className="h-16">
              <TableCell>3</TableCell>
              <TableCell className="text-sm">
                Tingkat kesulitan soal yang diberikan secara keseluruhan
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <RadioGroup
                    value={answers[3] ?? ""}
                    onValueChange={(v) =>
                      setAnswers((prev) => ({ ...prev, 3: v }))
                    }
                    className="!flex-row !items-center !justify-center gap-6"
                  >
                    <RadioGroupItem
                      value="kurang"
                      label="Kurang"
                      onClick={clearIfSame(3, "kurang")}
                    />
                    <RadioGroupItem
                      value="cukup"
                      label="Cukup"
                      onClick={clearIfSame(3, "cukup")}
                    />
                    <RadioGroupItem
                      value="lebih"
                      label="Lebih"
                      onClick={clearIfSame(3, "lebih")}
                    />
                  </RadioGroup>
                </div>
              </TableCell>
            </TableRow>

            {/* 4 */}
            <TableRow className="h-16 bg-muted">
              <TableCell>4</TableCell>
              <TableCell className="text-sm">
                Penulisan soal ujian telah mengikuti format yang disediakan
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <RadioGroup
                    value={answers[4] ?? ""}
                    onValueChange={(v) =>
                      setAnswers((prev) => ({ ...prev, 4: v }))
                    }
                    className="!flex-row !items-center !justify-center gap-8"
                  >
                    <RadioGroupItem
                      value="ya"
                      label="Ya"
                      onClick={clearIfSame(4, "ya")}
                    />
                    <RadioGroupItem
                      value="tidak"
                      label="Tidak"
                      onClick={clearIfSame(4, "tidak")}
                    />
                  </RadioGroup>
                </div>
              </TableCell>
            </TableRow>

            {/* 5 */}
            <TableRow className="h-16">
              <TableCell>5</TableCell>
              <TableCell className="text-sm">Soal perlu direvisi</TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <RadioGroup
                    value={answers[5] ?? ""}
                    onValueChange={(v) =>
                      setAnswers((prev) => ({ ...prev, 5: v }))
                    }
                    className="!flex-row !items-center !justify-center gap-8"
                  >
                    <RadioGroupItem
                      value="ya"
                      label="Ya"
                      onClick={clearIfSame(5, "ya")}
                    />
                    <RadioGroupItem
                      value="tidak"
                      label="Tidak"
                      onClick={clearIfSame(5, "tidak")}
                    />
                  </RadioGroup>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        {/* Tambah Komentar */}
        <div className="flex flex-col gap-3">
          <Typography variant="body-medium-bold">Tambah Komentar</Typography>
          <Textarea
            placeholder="Saran harus diisi (minimal 15 karakter dan maksimal 255 karakter)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={255}
            showCount
            helperText=" "
            className="min-h-[90px] resize-none"
          />
        </div>

        {/* Action buttons (layout dulu, logic disable nanti) */}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            disabled={!formReady}
            onClick={() => setOpenCancelDialog(true)}
          >
            Batal
          </Button>

          <Button
            variant="primary"
            disabled={!formReady}
            onClick={() => setOpenSaveDialog(true)}
          >
            Simpan
          </Button>
        </div>

        {/* Dialog Batal */}
        <Dialog open={openCancelDialog} onOpenChange={setOpenCancelDialog}>
          <DialogContent side="center" showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Tunggu Sebentar</DialogTitle>
              <InfoIcon className="absolute right-5 size-8 text-muted-foreground" />
            </DialogHeader>

            <DialogBody>
              <DialogDescription>
                Apakah Anda yakin ingin membatalkan tinjau soal ujian{" "}
                {namaSoalLabel}?
              </DialogDescription>

              <DialogFooter className="w-full">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-destructive text-destructive hover:bg-destructive/10"
                  onClick={() => setOpenCancelDialog(false)}
                >
                  Tidak, Kembali
                </Button>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setOpenCancelDialog(false);
                    navigate({ to: "/exam-review" });
                  }}
                >
                  Ya, Batalkan Sekarang
                </Button>
              </DialogFooter>
            </DialogBody>
          </DialogContent>
        </Dialog>

        {/* Dialog Simpan */}
        <Dialog open={openSaveDialog} onOpenChange={setOpenSaveDialog}>
          <DialogContent side="center" showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Tunggu Sebentar</DialogTitle>
              <InfoIcon className="absolute right-5 size-8 text-muted-foreground" />
            </DialogHeader>

            <DialogBody>
              <DialogDescription>
                Apakah Anda yakin informasi yang dimasukkan sudah benar?
              </DialogDescription>

              <DialogFooter className="w-full">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-destructive text-destructive hover:bg-destructive/10"
                  onClick={() => setOpenSaveDialog(false)}
                >
                  Cek Kembali
                </Button>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setOpenSaveDialog(false);

                    // nanti di sini tempat submit ke backend
                    toast.success(
                      `Berhasil meninjau soal ujian ${namaSoalLabel}!`
                    );

                    navigate({ to: "/exam-review" });
                  }}
                >
                  Ya, Simpan Sekarang
                </Button>
              </DialogFooter>
            </DialogBody>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";
import {
  Activity,
  Baby,
  CalendarDays,
  Calculator,
  HeartPulse,
  Scale,
  RotateCcw,
} from "lucide-react";
import Reveal from "../animations/Reveal";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function getLocalDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function getBMIInfo(bmi: number) {
  if (bmi < 18.5) {
    return {
      category: "Berat badan kurang",
      description: "Berat badan berada di bawah rentang normal.",
    };
  }

  if (bmi < 25) {
    return {
      category: "Berat badan normal",
      description: "Berat badan berada dalam rentang normal.",
    };
  }

  if (bmi < 30) {
    return {
      category: "Berat badan berlebih",
      description: "Berat badan berada di atas rentang normal.",
    };
  }

  return {
    category: "Obesitas",
    description: "Nilai BMI berada dalam kategori obesitas.",
  };
}

export default function HealthTools() {
  // BMI
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmiResult, setBmiResult] = useState<number | null>(null);

  // Pregnancy
  const [hpht, setHpht] = useState("");
  const [pregnancyResult, setPregnancyResult] = useState<{
    weeks: number;
    days: number;
    dueDate: Date;
  } | null>(null);

  function resetBMI() {
    setWeight("");
    setHeight("");
    setBmiResult(null);
  }

  function calculateBMI() {
    const weightValue = Number(weight);
    const heightValue = Number(height);

    if (
      !Number.isFinite(weightValue) ||
      !Number.isFinite(heightValue) ||
      weightValue <= 0 ||
      heightValue <= 0
    ) {
      setBmiResult(null);
      return;
    }

    const heightInMeters = heightValue / 100;
    const bmi = weightValue / (heightInMeters * heightInMeters);

    setBmiResult(Number(bmi.toFixed(1)));
  }

  function resetPregnancy() {
    setHpht("");
    setPregnancyResult(null);
  }

  function calculatePregnancy() {
    if (!hpht) {
      setPregnancyResult(null);
      return;
    }

    const startDate = getLocalDate(hpht);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (
      Number.isNaN(startDate.getTime()) ||
      startDate > today
    ) {
      setPregnancyResult(null);
      return;
    }

    const difference = today.getTime() - startDate.getTime();
    const totalDays = Math.floor(difference / 86400000);

    const weeks = Math.floor(totalDays / 7);
    const days = totalDays % 7;

    // Perkiraan HPL berdasarkan rumus Naegele:
    // HPHT + 280 hari (asumsi siklus 28 hari).
    const dueDate = addDays(startDate, 280);

    setPregnancyResult({
      weeks,
      days,
      dueDate,
    });
  }

  return (
    <section
      id="alat-bantu-kesehatan"
      className="scroll-mt-24 rounded-3xl bg-secondary-light px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary-dark">
            <HeartPulse size={16} />
            Fitur Kesehatan Digital
          </div>

          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Kalkulator Kesehatan
            </h2>

            <p className="mt-4 leading-7 text-text-muted">
              Gunakan kalkulator berikut untuk mendapatkan informasi
              awal mengenai Indeks Massa Tubuh dan perkiraan usia
              kehamilan.
            </p>
          </Reveal>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          {/* KALKULATOR BMI */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Scale size={28} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-text">
                  Kalkulator BMI / IMT
                </h3>
                <p className="mt-1 text-sm text-text-muted">
                  Indeks Massa Tubuh
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="bmi-weight"
                  className="mb-2 block text-sm font-semibold text-text"
                >
                  Berat Badan (kg)
                </label>

                <input
                  id="bmi-weight"
                  type="number"
                  min="1"
                  max="500"
                  step="0.1"
                  inputMode="decimal"
                  placeholder="Contoh: 60"
                  value={weight}
                  onChange={(event) => {
                    setWeight(event.target.value);
                    setBmiResult(null);
                  }}
                  className="min-h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label
                  htmlFor="bmi-height"
                  className="mb-2 block text-sm font-semibold text-text"
                >
                  Tinggi Badan (cm)
                </label>

                <input
                  id="bmi-height"
                  type="number"
                  min="1"
                  max="300"
                  step="0.1"
                  inputMode="decimal"
                  placeholder="Contoh: 165"
                  value={height}
                  onChange={(event) => {
                    setHeight(event.target.value);
                    setBmiResult(null);
                  }}
                  className="min-h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                type="button"
                onClick={calculateBMI}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Calculator size={19} />
                Hitung BMI
              </button>

              {bmiResult !== null && (
                <div
                  aria-live="polite"
                  className="rounded-2xl border border-primary/20 bg-secondary-light p-5"
                >
                  <p className="text-sm font-medium text-text-muted">
                    Hasil Indeks Massa Tubuh
                  </p>

                  <p className="mt-2 text-4xl font-bold text-primary-dark">
                    {bmiResult}
                  </p>

                  <div className="mt-4 border-t border-primary/10 pt-4">
                    <p className="text-sm text-text-muted">
                      Kategori
                    </p>

                    <p className="mt-1 text-lg font-bold text-text">
                      {getBMIInfo(bmiResult).category}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-text-muted">
                      {getBMIInfo(bmiResult).description}
                    </p>
                  </div>
                </div>
              )}
              {bmiResult !== null && (
                <button
                  type="button"
                  onClick={resetBMI}
                  className="mt-5 inline-flex items-center justify-center rounded-xl border border-border bg-slate-100 px-3 py-3 text-sm font-semibold text-text transition hover:bg-slate-200"
                >
                  <RotateCcw size={16} />
                  Reset Kalkulator
                </button>
              )}

              <p className="text-xs leading-6 text-text-muted">
                Klasifikasi ini menggunakan kategori BMI dewasa.
                Tidak ditujukan untuk anak-anak, remaja, atau
                penilaian BMI selama kehamilan.
              </p>
            </div>
          </div>

          {/* KALKULATOR KEHAMILAN */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Baby size={28} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-text">
                  Kalkulator Kehamilan
                </h3>
                <p className="mt-1 text-sm text-text-muted">
                  Usia Kehamilan dan HPL
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="pregnancy-hpht"
                  className="mb-2 block text-sm font-semibold text-text"
                >
                  Hari Pertama Haid Terakhir (HPHT)
                </label>

                <input
                  id="pregnancy-hpht"
                  type="date"
                  max={new Date().toLocaleDateString("en-CA")}
                  value={hpht}
                  onChange={(event) => {
                    setHpht(event.target.value);
                    setPregnancyResult(null);
                  }}
                  className="min-h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <p className="mt-2 text-xs leading-5 text-text-muted">
                  Masukkan tanggal hari pertama menstruasi
                  terakhir sebelum kehamilan.
                </p>
              </div>

              <button
                type="button"
                onClick={calculatePregnancy}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <CalendarDays size={19} />
                Hitung Usia Kehamilan
              </button>

              {pregnancyResult !== null && (
                <div
                  aria-live="polite"
                  className="rounded-2xl border border-primary/20 bg-secondary-light p-5"
                >
                  <p className="text-sm font-medium text-text-muted">
                    Perkiraan Usia Kehamilan
                  </p>

                  <p className="mt-2 text-3xl font-bold text-primary-dark">
                    {pregnancyResult.weeks} Minggu{" "}
                    {pregnancyResult.days} Hari
                  </p>

                  <div className="mt-4 border-t border-primary/10 pt-4">
                    <p className="text-sm text-text-muted">
                      Perkiraan Hari Persalinan (HPL)
                    </p>

                    <p className="mt-1 text-lg font-bold text-text">
                      {formatDate(pregnancyResult.dueDate)}
                    </p>
                  </div>
                </div>
              )}

              {pregnancyResult !== null && (
                <button
                  type="button"
                  onClick={resetPregnancy}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-text transition hover:bg-surface"
                >
                  <RotateCcw size={16} />
                  Reset Kalkulator
                </button>
              )}

              <p className="text-xs leading-6 text-text-muted">
                Perhitungan HPL menggunakan rumus Naegele
                (HPHT + 280 hari), dengan asumsi siklus menstruasi
                28 hari. Hasil merupakan perkiraan, bukan diagnosis.
                Konfirmasikan usia kehamilan dan HPL dengan
                tenaga kesehatan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

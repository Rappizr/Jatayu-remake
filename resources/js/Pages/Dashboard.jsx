import React from "react";
import { Head, Link } from "@inertiajs/react";
import JatayuLayout from "@/Layouts/JatayuLayout";
import {
    Server,
    Router,
    ClipboardList,
    CheckCircle2,
    ArrowRight,
} from "lucide-react";

export default function Dashboard() {
    const stats = [
        {
            name: "Total Perangkat",
            value: "24",
            icon: Server,
            color: "bg-blue-500",
        },
        {
            name: "Perangkat Aktif",
            value: "12",
            icon: Router,
            color: "bg-emerald-500",
        },
        {
            name: "Sedang Dipakai",
            value: "7",
            icon: ClipboardList,
            color: "bg-amber-500",
        },
        {
            name: "Tersedia di Gudang",
            value: "17",
            icon: CheckCircle2,
            color: "bg-indigo-500",
        },
    ];

    const recentPemakaian = [
        {
            id: 1,
            perangkat: "MikroTik RB4011iGS+",
            serial: "SN-882910",
            peminjam: "Helpdesk",
            lokasi: "Server Room Lt. 2",
            tanggal: "2026-12-06",
            status: "dipakai",
        },
        {
            id: 2,
            perangkat: "Cisco Catalyst 2960-X",
            serial: "SN-441092",
            peminjam: "Raffi",
            lokasi: "Lab Jaringan A",
            tanggal: "2026-12-05",
            status: "dikembalikan",
        },
        {
            id: 3,
            perangkat: "Ubiquiti UniFi U6 Pro",
            serial: "SN-992104",
            peminjam: "Budi",
            lokasi: "Aula Utama",
            tanggal: "2026-12-04",
            status: "dipakai",
        },
    ];

    return (
        <JatayuLayout title="Dashboard Ringkasan Aset">
            <Head title="Dashboard - Jatayu" />

            {/* Kartu Statistik */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.name}
                            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center gap-4"
                        >
                            <div
                                className={`${stat.color} p-3.5 rounded-lg text-white`}
                            >
                                <Icon className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    {stat.name}
                                </p>
                                <p className="text-2xl font-bold text-slate-800">
                                    {stat.value}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Tabel Riwayat Pemakaian Terbaru */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="font-semibold text-slate-800">
                        Aktivitas Pemakaian Terbaru
                    </h2>
                    <Link
                        href="/pemakaian"
                        className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                        Lihat Semua <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                                <th className="py-3.5 px-6">Perangkat</th>
                                <th className="py-3.5 px-6">Peminjam</th>
                                <th className="py-3.5 px-6">Lokasi</th>
                                <th className="py-3.5 px-6">Tgl Pemakaian</th>
                                <th className="py-3.5 px-6">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-sm">
                            {recentPemakaian.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="py-4 px-6">
                                        <p className="font-medium text-slate-800">
                                            {item.perangkat}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {item.serial}
                                        </p>
                                    </td>
                                    <td className="py-4 px-6 text-slate-700">
                                        {item.peminjam}
                                    </td>
                                    <td className="py-4 px-6 text-slate-700">
                                        {item.lokasi}
                                    </td>
                                    <td className="py-4 px-6 text-slate-600">
                                        {item.tanggal}
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                                                item.status === "dipakai"
                                                    ? "bg-amber-100 text-amber-800"
                                                    : "bg-emerald-100 text-emerald-800"
                                            }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </JatayuLayout>
    );
}

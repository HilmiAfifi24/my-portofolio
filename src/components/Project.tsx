import React from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock11 from '../assets/images/mock11.jpg';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Proyek Unggulan</h1>
        <div className="projects-grid">
            <div className="project">
                <img src={mock01} className="zoom" alt="thumbnail" width="100%"/>
                <h2>MOSA Manufacture — Platform Manufaktur</h2>
                <h4>ASP.NET Core · EF Core · PostgreSQL · React · TypeScript</h4>
                <p>
              •       Membangun sistem operasional manufaktur komprehensif untuk kontrol stok, perintah produksi, QC/NCR, dan pelacakan batch produk dari bahan baku hingga produk jadi.<br/>
              •       Menerapkan mekanisme kontrol persediaan FEFO dan integrasi pemindaian QR/Lot untuk mengintegrasikan proses pencatatan manual berbasis Excel secara otomatis dan akurat.<br/>
              •       Menyediakan keamanan otentikasi JWT, RBAC, pelacakan audit trail, dan 5 dashboard analitik pelaporan pada arsitektur Clean Architecture.
                </p>
            </div>
            <div className="project">
                <img src={mock02} className="zoom" alt="thumbnail" width="100%"/>
                <h2>Focus Group Capital App — Super App Multi-Perusahaan</h2>
                <h4>Laravel 12 · React · Docker · GitHub Actions</h4>
                <p>
              •       Merancang super app operasional terpadu yang melayani 4 anak perusahaan, mencakup modul Penawaran, SPK/Kontrak, Penagihan, Anggaran, Penggajian, Presensi, dan Manajemen Tugas.<br/>
              •       Mengotomatisasi workflow bisnis mulai dari approval penawaran hingga penerbitan invoice dengan riwayat status transaksi yang transparan dan dapat ditelusuri.<br/>
              •       Mengintegrasikan sistem notifikasi real-time via WhatsApp dan in-app notification menggunakan background jobs/queues, serta laporan keuangan dan progres proyek.
                </p>
            </div>
            <div className="project">
                <img src={mock03} className="zoom" alt="thumbnail" width="100%"/>
                <h2>MorrusPOS — Platform POS & Multi-Outlet</h2>
                <h4>ASP.NET Core · EF Core · PostgreSQL · React · TypeScript · SignalR · Docker</h4>
                <p>
              •       Membangun sistem Point of Sale terintegrasi untuk bisnis retail & F&B multi-outlet, mencakup transaksi kasir (sesi, void, cetak struk, storefront publik) dan kontrol persediaan terpusat (stock opname, transfer antar-cabang, konsinyasi).<br/>
              •       Mengimplementasikan keamanan otentikasi JWT dan RBAC untuk 6 peran pengguna (Owner, Admin, Kepala Cabang, Kasir, Gudang, Keuangan) serta pembatasan akses berbasis lokasi outlet.<br/>
              •       Memproduksi pembaruan stok real-time via SignalR, Outbox Pattern, dan background jobs dengan monitoring queue untuk menjamin konsistensi laporan keuangan dan operasional.
                </p>
            </div>
            <div className="project">
                <img src={mock11} className="zoom" alt="thumbnail" width="100%"/>
                <h2>MCB — Multi-Client Business Operations Platform</h2>
                <h4>Laravel · MySQL · React · Vite</h4>
                <p>
              •       Membangun sistem operasional bisnis terintegrasi untuk mengelola procurement, sales order, inventory receiving, pickup, delivery, invoice, serta dokumen komersial secara end-to-end.<br/>
              •       Mengimplementasikan workflow multi-client dengan isolasi data per workspace, partial receiving/pickup, versioning PO, snapshot harga, kontrol dokumen, dan otomatisasi pengiriman PO ke supplier melalui email.<br/>
              •       Mengembangkan modul keuangan AP/AR, profit & loss, integrasi kurs BCA/Bank Indonesia, dashboard analitik, ekspor laporan PDF, autentikasi Sanctum, role-based access, dan database backup.
                </p>
            </div>
        </div>
    </div>
    );
}

export default Project;

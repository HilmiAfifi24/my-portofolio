import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Pengalaman Kerja & Pendidikan</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="Februari 2026 – Sekarang"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Full Stack Developer</h3>
            <h4 className="vertical-timeline-element-subtitle">CV. Morrus Digital Connecting · Full-time · Hybrid</h4>
            <p>
              • Mengembangkan 3 aplikasi web skala penuh berbasis Laravel, ASP.NET Core, React, dan TypeScript dari tahap analisis kebutuhan bisnis hingga deployment siap pakai.<br/>
              • Merancang skema database relasional yang terstruktur serta memanfaatkan RESTful API untuk melayani 12 modul frontend dan 3 integrasi API pihak ketiga.<br/>
              • Mengimplementasikan skema otentikasi JWT, Role-Based Access Control (RBAC) untuk 5 tingkatan peran pengguna, serta sistem audit trail untuk transparansi pelacakan perubahan data.<br/>
              • Membangun dan mengelola otomatisasi deployment staging & produksi menggunakan Docker, GitHub Actions, VPS, SSL/TLS, dan Cloudflare, yang berhasil memangkas waktu rilis dari ~45 menit menjadi 10 menit.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="November 2025 – Januari 2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Software Engineer</h3>
            <h4 className="vertical-timeline-element-subtitle">PT. Peduly Indonesia · Kontrak 3 Bulan · Hybrid</h4>
            <p>
              • Arsitek dan pengembang sistem Single Sign-On (SSO) terpusat serta hak akses berbasis peran (RBAC) untuk 4 ekosistem aplikasi bisnis (Zainzo Business Platform & microservices) menggunakan perancangan Clean Architecture.<br/>
              • Membangun RESTful API dan mengintegrasikan antarmuka frontend berbasis Laravel & React untuk modul bisnis operasional, akuntansi keuangan, dan manajemen kontak.<br/>
              • Memperkuat lapisan validasi data, logging terstruktur, dan error handling pada API donasi & transaksi Peduly App, berhasil menurunkan tingkat kegagalan transaksi hingga ~30% serta menyelaraskan integrasi API ke aplikasi Flutter.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="April 2025 – Oktober 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Full Stack Developer</h3>
            <h4 className="vertical-timeline-element-subtitle">PT. Sinergi Dimensi Informatika · Magang Wajib Kampus · Hybrid</h4>
            <p>
              • Mengembangkan arsitektur backend ASP.NET Core Web API dengan Entity Framework Core, lengkap dengan skema otorisasi dan kontrol hak akses pengguna.<br/>
              • Membangun antarmuka pengguna berbasis React + TypeScript yang responsif dan terhubung secara seamless ke API backend.<br/>
              • Menulis 25 skenario automated end-to-end (E2E) testing menggunakan Playwright, melakukan debugging sistematis, serta refactoring kode untuk memastikan kestabilan aplikasi sebelum rilis produksi.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Juli 2024 – April 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Web Developer</h3>
            <h4 className="vertical-timeline-element-subtitle">PT. Javanese Code Technology · Full-time · WFH</h4>
            <p>
              • Mengembangkan dan memelihara berbagai aplikasi web kustom untuk klien enterprise secara kolaboratif dalam tim engineering, mulai dari perancangan arsitektur hingga serah terima proyek.<br/>
              • Mentransformasi kebutuhan teknis klien menjadi fitur-fitur baru yang efisien, melakukan bug fixing cepat, dan mengoptimalkan struktur kode demi menjaga kualitas klien dan SLA penyelesaian proyek.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Oktober 2023 – Juli 2024"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Full Stack Developer</h3>
            <h4 className="vertical-timeline-element-subtitle">Vinix7 · Magang · WFH</h4>
            <p>
              • Berkolaborasi aktif dalam tim pengembang untuk memanufaktur RESTful API backend dan komponen antarmuka frontend interaktif.<br/>
              • Melakukan analisis performa dan refactoring query backend, sukses mempercepat waktu muat halaman (load time) aplikasi dari 4 detik menjadi 2 detik.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="Sedang Berjalan"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">S1 Computer Science</h3>
            <h4 className="vertical-timeline-element-subtitle">BINUS University (Binus Online)</h4>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="Agustus 2023 – Oktober 2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">D3 Teknik Informatika</h3>
            <h4 className="vertical-timeline-element-subtitle">Politeknik Elektronika Negeri Surabaya (PENS) · IPK 3.60 / 4.00</h4>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;

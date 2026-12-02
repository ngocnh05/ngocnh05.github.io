import { basicInfoItem, whatIcandoItem } from "@/types/honePageInfo"

export const HOMEPAGE_BASIC_INFOR : basicInfoItem = {
    fullname: 'Nguyễn Thị Hồng Ngọc',
    position: 'Web, Android & Aspiring AI Engineer',
    desciption: 'Sinh viên năm cuối ngành Công nghệ Đa phương tiện, Khoa Công nghệ thông tin – Trường Đại học Mở Hà Nội. Có nền tảng lập trình Web (Next.js, TypeScript), phát triển ứng dụng Android (Java, Kotlin, Jetpack Compose, SQLite) cùng tư duy thiết kế UI/UX và quản lý chất lượng hệ thống (QA/QC). Định hướng phát triển chuyên sâu vào kỹ thuật phần mềm và ứng dụng AI thực chiến.',
    linkToResume: 'https://drive.google.com/drive/folders/1epDxuMO4_IfGCmHI48eK2JrPXjeeRoBh?usp=sharing',
    resumePreviewUrl: 'https://drive.google.com/file/d/1NZaY3VLVdtJXhsr9zVJucHlrz5uR6ma6/preview'
}

export const LINK_IMAGE = [];

export const PLACEHOLDER_IMAGES = [
    { id: 1, title: 'Web & System Architecture', dimension: 'Next.js · React · TypeScript', ratio: 'HonuHome' },
    { id: 2, title: 'Android & SQLite Engineering', dimension: 'Java · Kotlin · Jetpack Compose', ratio: 'SpaceShooter & ContactManager' },
    { id: 3, title: 'UI/UX, QA & AI Readiness', dimension: 'Figma · ERD · QA/QC · HOU IT', ratio: 'Aspiring AI Engineer' },
];

export const WHATICANDO_INFO : whatIcandoItem = [
    {
        linkToImage: '/deploy_image.png',
        title: 'WEB DEVELOPMENT & SYSTEM ARCHITECTURE',
        icons: [],
        contain: [
            'Xây dựng ứng dụng web hiện đại với Next.js (App Router), React, TypeScript và Tailwind CSS.',
            'Phân tích nghiệp vụ, thiết kế luồng vận hành, mô hình thực thể liên kết (ERD) và kiểm thử dữ liệu với Zod.',
            'Thực chiến quy trình quản lý mã nguồn bằng Git/GitHub, phối hợp nhóm và triển khai tự động qua GitHub Actions.'
        ]
    },
    {
        linkToImage: '/ml_image.png',
        title: 'ANDROID MOBILE & DATABASE SYSTEMS',
        icons: [],
        contain: [
            'Phát triển ứng dụng Android gốc bằng Java và Kotlin (bao gồm giao diện hiện đại với Jetpack Compose).',
            'Thiết kế và thao tác cơ sở dữ liệu cục bộ SQLite (SQLiteOpenHelper, CRUD, Cursor) kết hợp đa luồng ExecutorService.',
            'Xử lý các thành phần Android chuyên sâu: Custom Canvas View, Bound Service, BroadcastReceiver và Notification.'
        ]
    },
    {
        linkToImage: '/computer_graphic_image.png',
        title: 'UI/UX DESIGN, QA & MULTIMEDIA PRODUCTION',
        icons: [],
        contain: [
            'Nghiên cứu người dùng (User Persona, User Flow), thiết kế Wireframe và Prototype tương tác trên Figma.',
            'Lập kế hoạch kiểm thử, quản lý chất lượng phần mềm (QA/QC) và rà soát trải nghiệm người dùng đầu cuối.',
            'Sản xuất nội dung đa phương tiện, thiết kế đồ họa 2D và ứng dụng AI Text-to-Speech trong biên tập video số.'
        ]
    }
]
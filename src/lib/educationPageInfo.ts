import { basicInfoItem, EducationDetailItems } from "@/types/educationPageInfo";

export const EDUCATION_BASIC_INFO : basicInfoItem = {
    linkToImage: '/education_image.svg',
    heading1: "HỌC VẤN",
    heading2: "Quá trình đào tạo & Chuyên môn",
    description: "Nền tảng học vấn chính quy tại Khoa Công nghệ Thông tin (ngành Công nghệ Đa phương tiện) – Trường Đại học Mở Hà Nội, kết hợp giữa lập trình phần mềm (Web, Android, SQLite), tư duy hệ thống và thiết kế UI/UX."
}

export const EDUCATION_DETAILS_INFO : EducationDetailItems = [
    {
        schoolName: "Trường Đại học Mở Hà Nội (HOU)",
        period: "2023 – Hiện tại",
        major: "Công nghệ Đa phương tiện – Khoa Công nghệ thông tin (Sinh viên năm cuối)",
        logoSrc: "/hou_logo.png",
        logoAlt: "Logo Trường Đại học Mở Hà Nội",
        bullets: [
            "Nền tảng chuyên môn CNTT & Đa phương tiện: Lập trình ứng dụng di động (Android/Java/Kotlin), Hệ cơ sở dữ liệu (SQLite), Phát triển Web (TypeScript/Next.js), Thiết kế UI/UX và Đồ họa 2D.",
            "Hoạt động kỹ thuật & truyền thông: Thành viên Ban Kỹ thuật tại CLB SV Vận động hiến máu ĐH Mở Hà Nội & CLB Truyền thông FNEWS — thiết kế ấn phẩm nhận diện sự kiện và sản xuất video recap.",
            "Dự án & Đồ án tiêu biểu: Hệ thống quản lý nhà trọ HonuHome (SmartTro) bằng Next.js/TypeScript; game Android 2D SpaceShooter (Bound Service/BroadcastReceiver); ứng dụng Contact Manager (SQLite) và Prototype UI/UX Ecoz.",
        ],
    },
]

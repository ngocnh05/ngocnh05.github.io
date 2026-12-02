import { ProjectShowcaseCardProps } from "@/types/projectsPageInfo";

export const PROJECTS_BASIC_INFO = {
  title: "Dự án tiêu biểu",
  description:
    "Các hệ thống Web, ứng dụng di động Android (Java/Kotlin/SQLite) và case study thiết kế UI/UX được hoàn thiện trong quá trình học tập và làm việc nhóm.",
  linkToGitHub: "https://github.com/ngocnh05",
};

export const PROJECTS_DETAILS: ProjectShowcaseCardProps[] = [
  {
    title: "HonuHome (SmartTro) – Hệ thống Quản lý Nhà trọ Thông minh",
    description:
      "Ứng dụng web quản lý nhà trọ và căn hộ xây dựng trên Next.js 16, React 19, TypeScript, Tailwind CSS và Zod. Đảm nhận phân tích yêu cầu người dùng, thiết kế luồng nghiệp vụ, kiến trúc ERD, kiểm soát chất lượng (QA/QC) và hoàn thiện giao diện các phân hệ phòng trọ, khách thuê, hợp đồng, hóa đơn tự động.",
    techs: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Zod", "QA / System Design"],
    codeUrl: "https://github.com/ngocnh05/honu_home",
    detailUrl: "https://github.com/ngocnh05/honu_home/blob/main/ARCHITECTURE.md",
    media: {
      type: "image",
      src: "/projects/honuhome-erd.png",
      alt: "HonuHome System Entity Relationship Diagram",
    },
  },
  {
    title: "SpaceShooter – Game Bắn Tàu Không Gian Android 2D",
    description:
      "Game arcade 2D trên Android viết bằng Java với Custom Canvas View (ShooterView) xử lý va chạm, điều khiển kéo-thả tàu, hệ thống 3 mạng và điều kiện thắng. Áp dụng Bound Service (EnemyService) kết hợp Handler và BroadcastReceiver để sinh tàu địch định kỳ, cùng GameNotification thông báo kết quả.",
    techs: ["Java", "Android SDK", "Custom View (Canvas)", "Bound Service", "BroadcastReceiver", "Notification"],
    codeUrl: "https://github.com/ngocnh05/android-space-shooter",
    detailUrl: "https://github.com/ngocnh05/android-space-shooter#readme",
  },
  {
    title: "Contact Manager – Ứng dụng Quản lý Danh bạ SQLite",
    description:
      "Ứng dụng Android quản lý danh bạ hoạt động độc lập với CSDL SQLite cục bộ (SQLiteOpenHelper, đầy đủ CRUD). Tối ưu hiệu năng truy vấn không chặn giao diện bằng ExecutorService đa luồng, kiểm tra dữ liệu đầu vào và hộp thoại AlertDialog xác nhận xóa an toàn.",
    techs: ["Java", "Android Native", "SQLite", "SQLiteOpenHelper", "ExecutorService", "CRUD"],
    codeUrl: "https://github.com/ngocnh05/android-contact-manager",
    detailUrl: "https://github.com/ngocnh05/android-contact-manager#readme",
  },
  {
    title: "Android Practice Apps – Bộ Ứng dụng Kotlin & Java",
    description:
      "Kho tổng hợp các ứng dụng thực hành phát triển di động gồm ứng dụng tính chu vi/diện tích viết bằng Kotlin & Jetpack Compose, Form hồ sơ sinh viên kiểm tra định dạng dữ liệu (Validation) và ứng dụng danh sách dùng ListView/ArrayAdapter.",
    techs: ["Kotlin", "Jetpack Compose", "Java", "Validation", "ListView", "Android Studio"],
    codeUrl: "https://github.com/ngocnh05/android-practice-apps",
    detailUrl: "https://github.com/ngocnh05/android-practice-apps#readme",
  },
  {
    title: "Ecoz – Thiết kế UI/UX Ứng dụng Thuê Xe Điện",
    description:
      "Case study thiết kế sản phẩm ứng dụng thuê xe điện đô thị tại Hà Nội. Khảo sát thực tế nhu cầu người dùng, phác thảo User Persona, xây dựng User Flow tối ưu và hoàn thiện toàn bộ Wireframe cùng Prototype tương tác trên Figma.",
    techs: ["Figma", "UI/UX Design", "User Persona", "User Flow", "Wireframe", "Prototype"],
  },
];

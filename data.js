// ข้อมูลประวัติการทำงาน (Work History Data)
// สามารถแก้ไขข้อมูลในนี้ได้ตามต้องการ

const workHistoryData = [
    {
        year: 2024,
        month: 12,
        monthName: "ธันวาคม",
        title: "Senior Developer",
        company: "Tech Solutions Co., Ltd.",
        description: "พัฒนาระบบจัดการข้อมูลขนาดใหญ่ด้วย React และ Node.js ดูแลทีมพัฒนา 5 คน",
        tags: ["React", "Node.js", "Team Lead", "Big Data"],
        images: [] // Array of image paths: ["image/2024/photo1.jpg", "image/2024/photo2.jpg"]
    },
    {
        year: 2024,
        month: 8,
        monthName: "สิงหาคม",
        title: "Full Stack Developer",
        company: "Digital Innovation Inc.",
        description: "พัฒนาเว็บแอปพลิเคชันและ API สำหรับระบบ E-commerce ใช้เทคโนโลยี Vue.js และ Python Django",
        tags: ["Vue.js", "Python", "Django", "API"],
        images: [] // Array of image paths
    },
    {
        year: 2023,
        month: 6,
        monthName: "มิถุนายน",
        title: "Frontend Developer",
        company: "Creative Web Agency",
        description: "ออกแบบและพัฒนา UI/UX สำหรับเว็บไซต์ลูกค้า ใช้ React และ TypeScript",
        tags: ["React", "TypeScript", "UI/UX", "Design"],
        images: [] // Array of image paths
    },
    {
        year: 2023,
        month: 2,
        monthName: "กุมภาพันธ์",
        title: "Web Developer",
        company: "Startup Hub",
        description: "พัฒนาเว็บไซต์และแอปพลิเคชันมือถือด้วย React Native และ Firebase",
        tags: ["React Native", "Firebase", "Mobile App"],
        images: [] // Array of image paths
    },
    {
        year: 2022,
        month: 10,
        monthName: "ตุลาคม",
        title: "Junior Developer",
        company: "Software House",
        description: "เริ่มต้นอาชีพในฐานะ Junior Developer เรียนรู้และพัฒนาโปรเจกต์ด้วย HTML, CSS, JavaScript",
        tags: ["HTML", "CSS", "JavaScript", "Learning"],
        images: [
            "image/2022/20260103_145807.jpg",
            "image/2022/20260103_145816.jpg",
            "image/2022/20260103_145821.jpg"
        ] // ตัวอย่างรูปภาพหลายรูปจากโฟลเดอร์ 2022
    },
    {
        year: 2022,
        month: 5,
        monthName: "พฤษภาคม",
        title: "Intern Developer",
        company: "Tech Startup",
        description: "ฝึกงานในตำแหน่ง Developer Intern เรียนรู้การพัฒนาเว็บแอปพลิเคชัน",
        tags: ["Internship", "Learning", "Web Development"],
        images: [
            "image/2022/2023/cf06561a-a073-40a7-b752-09a3713f9434.jpg"
        ] // ตัวอย่างรูปภาพจากโฟลเดอร์ 2022
    }
];

// เรียงข้อมูลตามปีและเดือน (ใหม่สุดก่อน)
workHistoryData.sort((a, b) => {
    if (a.year !== b.year) {
        return b.year - a.year; // ปีใหม่ก่อน
    }
    return b.month - a.month; // เดือนใหม่ก่อน
});

// ===============================
// CURSOR FOLLOW
// ===============================

const cursor = document.getElementById("cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.pageX + "px";
    cursor.style.top = e.pageY + "px";
});


// ===============================
// SMOOTH SCROLL (NAV)
// ===============================

const links = document.querySelectorAll(".navbar a");

links.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (!target) return;

        window.scrollTo({
            top: target.offsetTop - 80,
            behavior: "smooth"
        });
    });
});


// ===============================
// SCROLL REVEAL
// ===============================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

const hiddenElements = document.querySelectorAll(
    ".project-card-premium, .project-card, .card, .soft-card, .about-container"
);

hiddenElements.forEach(el => observer.observe(el));


// ===============================
// PROJECT DATA (เนื้อหาเชิงลึก + ธีมสีเฉพาะโปรเจกต์)
// key ต้องตรงกับ onclick="openModal('...')" ใน index.html
// หมายเหตุ: เปลี่ยน path รูปภาพให้ตรงกับไฟล์จริงในโฟลเดอร์ project/ ของโบว์
// ===============================

const projectDetails = {

    // ------------------------------------------------
    // โปรเจกต์ 1: Event System — ธีมสีเลือดหมู (สีคณะ)
    // ------------------------------------------------
    event: {
        theme: "event",
        icon: "🎓",
        tag: "Senior Project · Full-Stack Development",
        title: "Faculty Event Application System",
        role: "Full-Stack Developer & Project Owner (End-to-End Development)",

        quickFacts: [
            { icon: "⏱️", label: "ลักษณะงาน", value: "โปรเจกต์จบ (Capstone)" },
            { icon: "👥", label: "รูปแบบทีม", value: "พัฒนาคนเดียวครบวงจร" },
            { icon: "🛠️", label: "เทคโนโลยีหลัก", value: "React Native · React · Firebase" }
        ],

        objective: "เนื่องจากในแต่ละภาคเรียน คณะและสาขาวิชาต่างๆ มีการจัดกิจกรรมเป็นจำนวนมาก แต่เดิมการประชาสัมพันธ์ส่วนใหญ่ทำผ่านโซเชียลมีเดียอย่าง Line หรือ Facebook ซึ่งมีข้อจำกัดด้านหน้าฟีดที่เลื่อนลงไปเรื่อยๆ จนข้อมูลเดิมถูกกลบ ทำให้นิสิตและบุคลากรพลาดกิจกรรมสำคัญบ่อยครั้ง ระบบนี้จึงถูกพัฒนาขึ้นเพื่อเป็นศูนย์รวมข้อมูลข่าวสารที่มีประสิทธิภาพ เข้าถึงง่าย และแก้ปัญหาข้อมูลสูญหายบนหน้าฟีดโซเชียลมีเดียได้อย่างตรงจุด",
        scope: "ระบบถูกออกแบบแยกสถาปัตยกรรมเป็น 2 ส่วนหลัก คือ Mobile Application สำหรับนิสิตและบุคลากรทั่วไป และ Web Application สำหรับผู้ดูแลระบบ โดยแบ่งสิทธิ์การใช้งานแบบ Role-Based Access Control เป็น Super Admin และ Department Admin เพื่อบริหารจัดการข้อมูลกิจกรรมของคณะฯ ทั้งหมด",
        techStack: ["React Native", "React", "Figma", "Firebase", "MySQL (XAMPP)", "JavaScript", "HTML5 / CSS3"],

        story: [
            {
                heading: "📌 ที่มาและความสำคัญของปัญหา",
                text: "นิสิตและบุคลากรในคณะฯ มักพลาดข่าวสารและกิจกรรมสำคัญเพราะช่องทางประชาสัมพันธ์กระจัดกระจายและอัปเดตล่าช้า ต้องเสียเวลาไล่หาข้อมูลย้อนหลังบนหน้าฟีดที่เลื่อนผ่านไปเรื่อยๆ ฉันจึงเริ่มออกแบบระบบที่รวมทุกอย่างไว้ในที่เดียว เข้าถึงง่ายผ่านมือถือ และมีหลังบ้านที่จัดการข้อมูลได้แบบเรียลไทม์"
            },
            {
                heading: "⚡ ไฮไลท์ฟังก์ชัน: ระบบแจ้งเตือนอัจฉริยะ",
                text: "ระบบมีเมนูกระดิ่งแจ้งเตือนกิจกรรมที่จะเกิดขึ้นล่วงหน้าภายใน 3 วัน พร้อม Push Notification อัตโนมัติทันทีที่มีกิจกรรมใหม่ถูกประกาศ เพื่อปิดโอกาสพลาดทุกนัดสำคัญของคณะฯ"
            },
            {
                heading: "🏆 ประโยชน์ที่เกิดขึ้นจริง",
                text: "ระบบช่วยรวบรวมข้อมูลข่าวสารกิจกรรมทั้งหมดของคณะไว้ในที่เดียว (Centralization) ลดความซ้ำซ้อนและความล่าช้าในการส่งต่อข้อมูล ขณะเดียวกันบุคลากรแต่ละภาควิชาก็สามารถอัปเดตข้อมูลได้เองอย่างอิสระและกระจายข่าวสารตรงถึงกลุ่มเป้าหมายได้ทันที"
            }
        ],

        architecture: [
            {
                title: "📱 Frontend – Mobile Application",
                text: "Event Display แยกหมวดหมู่ตามต้นสังกัด (คณะ/หลักสูตร/ภาควิชา/หน่วยงาน/สโมสรนิสิต) พร้อมรายละเอียดครบถ้วน, Monthly Calendar ปฏิทินรายเดือน และ Status Filtering กรองสถานะกิจกรรม 3 รูปแบบ (Upcoming / In Progress / Completed)"
            },
            {
                title: "💻 Backend – Web Application",
                text: "แบ่งสิทธิ์แบบ Role-Based Access Control 2 ระดับ: Super Admin ควบคุม Master Data และ Global Dashboard ทั้งคณะ ส่วน Department Admin จัดการกิจกรรมและดู Dashboard เฉพาะหน่วยงานของตนเอง"
            }
        ],

        highlight: "🎯 สิ่งที่ได้เรียนรู้: จากโปรเจกต์นี้ฉันได้พัฒนาทักษะ Full-Stack Development อย่างก้าวกระโดดทั้งฝั่ง Frontend (React, React Native) และ Backend/Database (Firebase, MySQL) พร้อมฝึกการคิดเชิงตรรกะในการออกแบบฐานข้อมูลเชิงสัมพันธ์ (Relational Database) และการกำหนดสิทธิ์การเข้าถึงข้อมูล (Role-Based Access Control) ที่ปลอดภัยและมีประสิทธิภาพ ตลอดจนได้ฝึกบริหารเวลาแบบ Software Development Life Cycle ตั้งแต่วิเคราะห์ปัญหาจริงจนถึงส่งมอบเป็นแอปพลิเคชันที่ใช้งานได้จริง",

        galleryGroups: [
            {
                label: "📱 หน้าจอฝั่งผู้ใช้งาน (Mobile App)",
                cols: 2,
                portrait: true,
                images: [
                    { src: "project/Event1.png", caption: "หน้าจอแสดงรายละเอียดกิจกรรม" },
                    { src: "project/Event2.png", caption: "ระบบ Push Notification แจ้งเตือนล่วงหน้า" }
                ]
            },
            {
                label: "💻 หน้าจอฝั่งผู้ดูแลระบบ (Admin Web)",
                cols: 2,
                portrait: false,
                images: [
                    { src: "project/Event3.png", caption: "หน้าจอที่Superadmin เพิ่มสิทธิ์Adminระดับหน่วยงานเข้ามาทำงาน" },
                    { src: "project/Event4.png", caption: "Adminระดับหน่วยงาน เพิ่มกิจกรรมในหน่วยงานที่รับผิดชอบลงในระบบ" }
                ]
            }
        ],

        // เงื่อนไข: โปรเจกต์ 1 ต้องมีปุ่ม Figma 2 ปุ่ม (ผู้ใช้งาน / แอดมิน)
        buttons: [
            { label: "Figma ฝั่งผู้ใช้งาน (Mobile)", icon: "fa-solid fa-mobile-screen-button", link: "https://www.figma.com/design/Pz7OwF3DhD46cVw6K4WWcc/Untitled?node-id=0-1&t=xNxg2IRwOtnXRF4y-1" },
            { label: "Figma ฝั่งแอดมิน (Web)", icon: "fa-solid fa-display", link: "https://www.figma.com/design/Pz7OwF3DhD46cVw6K4WWcc/Untitled?node-id=186-3362&t=xNxg2IRwOtnXRF4y-1" }
        ]
    },

    // ------------------------------------------------
    // โปรเจกต์ 2: Smartket — ธีมเขียวพาสเทล/สดใส
    // ------------------------------------------------
    smartket: {
        theme: "smartket",
        icon: "🥦",
        tag: "QE Sprint · 3 วัน",
        title: "Smartket: Fresh Produce E-Commerce",
        role: "Lead QA / Software Tester & Assistant System Analyst",

        quickFacts: [
            { icon: "⏱️", label: "ระยะเวลา", value: "3 วัน (สอบ QE)" },
            { icon: "👥", label: "ทีม", value: "11 คน (สหสาขาวิชาชีพ)" },
            { icon: "🐞", label: "บั๊กที่ตรวจพบ", value: "19 ประเด็นปัญหา" }
        ],

        objective: "โปรเจกต์จำลองการทำงานจริงภายใต้สถานการณ์กดดันของการสอบ QE ร่วมกับทีมขนาดใหญ่ 11 คน เพื่อสร้างแพลตฟอร์มซื้อขายผักผลไม้สดแบบ End-to-End โดยความท้าทายหลักไม่ใช่แค่การทำเว็บ E-Commerce ทั่วไป แต่คือการจัดการ 'วงจรชีวิตของผักและผลไม้' ที่มีเงื่อนไขเรื่องวันหมดอายุที่ซับซ้อนและเปราะบางมาก",
        scope: "ครอบคลุมหน้าแสดงสินค้าและหมวดหมู่ (ผัก/ผลไม้) พร้อมระบบตรวจสอบสต็อกแบบเรียลไทม์, ระบบจองสินค้าพร้อม Server Countdown 5 นาทีก่อนยกเลิกออเดอร์อัตโนมัติ ไปจนถึงระบบชำระเงินที่ต้องแนบหลักฐานการโอนและอัปเดตสถานะการจัดส่ง",
        techStack: ["QA Testing", "Bug Tracking & Report", "Business Logic Analysis", "Auth Guard / Session Testing"],

        story: [
            {
                heading: "🎯 ความท้าทายที่สุด: จัดการ 'สินค้าสด'",
                text: "ผักและผลไม้แต่ละประเภทมีอายุการเก็บรักษาไม่เท่ากัน ระบบต้องเช็กวันหมดอายุอัตโนมัติ และปรับลดราคาลงอัตโนมัติ (Dynamic Pricing / Flash Sale) เมื่อสินค้าใกล้ถึงจุดที่ความสดลดลง เพื่อกระตุ้นยอดขายและลดการสูญเสีย (Food Waste) หากขายไม่ทันและถึงกำหนดหมดอายุ ระบบต้องตัดสต็อกอัตโนมัติและล็อกไม่ให้แสดงบนหน้าเว็บฝั่งลูกค้าทันที"
            },
            {
                heading: "🔒 ระบบจองสินค้าและคืนสต็อก (Safe Order System)",
                text: "เพื่อป้องกันปัญหาลูกค้ากดสินค้าใส่ตะกร้าทิ้งไว้จนของเน่าเสียค้างสต็อก ทีมนำลอจิก Server Countdown 5 นาทีมาใช้ หากลูกค้าไม่แนบสลิปชำระเงินภายในเวลาที่กำหนด ระบบจะยกเลิกออเดอร์ทันทีเพื่อคืนสต็อกผักสดให้ลูกค้าคนอื่น"
            },
            {
                heading: "🔍 การดักจับข้อผิดพลาด (QA Insights)",
                text: "ภายในเวลา 3 วัน ฉันตรวจพบและสรุปประเด็นปัญหาได้ถึง 19 ข้อ เช่น บั๊กที่ปล่อยให้ผู้ใช้ที่ยังไม่ล็อกอินกดเพิ่มสินค้าลงตะกร้าได้ (แก้ไขด้วยการทำ Auth Guard เปลี่ยนเส้นทางไปหน้า Login) และหน้าประวัติคำสั่งซื้อที่ขาดแท็บ 'กำลังจัดส่ง' ทำให้ลูกค้าสับสนสถานะของสดที่กำลังเดินทาง"
            }
        ],

        highlight: "🏆 สามารถควบคุมคุณภาพระบบจัดจำหน่ายของสดที่มีเงื่อนไขเรื่องเวลาและวันหมดอายุที่ซับซ้อน ให้ทำงานได้อย่างถูกต้อง แม่นยำ และปลอดภัย พร้อมบริหารจัดการงานร่วมกับทีม 11 คนสำเร็จลุล่วงภายใน 72 ชั่วโมง ได้รับคำชมเชยในการทำเอกสารสรุปบั๊กที่ละเอียดและชัดเจน ช่วยให้ Developer แก้โค้ดต่อได้ทันทีโดยไม่หลงทาง",

        galleryGroups: [
            {
                label: "🛒 หน้าแสดงสินค้าและหมวดหมู่ (User Shopping Journey)",
                cols: 2,
                portrait: false,
                images: [
                    { src: "project/Smart1.png", caption: "หน้าหมวดหมู่ผักสด พร้อมป้ายราคาพิเศษสำหรับผักใกล้ถึงกำหนดเคลียร์สต็อก" },
                    { src: "project/Smart2.png", caption: "หน้าหมวดหมู่ผลไม้สด พร้อมระบบตรวจสอบสต็อกคงเหลือแบบเรียลไทม์" }
                ]
            },
            {
                label: "💳 ระบบตรวจสอบและชำระเงิน (Secure Checkout)",
                cols: 1,
                portrait: false,
                images: [
                    { src: "project/Smart3.png", caption: "หน้าชำระเงิน พร้อมอัปโหลดสลิปธนาคารและไทม์ไลน์นับถอยหลัง 5 นาที" }
                ]
            }
        ],

        // เงื่อนไข: โปรเจกต์ 2 ไม่ต้องมีปุ่ม Figma
        buttons: []
    },

    // ------------------------------------------------
    // โปรเจกต์ 3: Recruitment / SA — ธีมเงิน/เทาพรีเมียม
    // ------------------------------------------------
    sa: {
        theme: "sa",
        icon: "🧩",
        tag: "Systems Analysis & Design",
        title: "Smart Recruitment Management System",
        role: "System Analyst (Co-Analyst) & Lead UI/UX Designer (Mobile Frontend)",

        quickFacts: [
            { icon: "🏢", label: "ขอบเขตธุรกิจ", value: "10 สาขาทั่วประเทศ" },
            { icon: "📐", label: "เอกสารหลัก", value: "DFD · Swimlane" },
            { icon: "🎨", label: "เครื่องมือออกแบบ", value: "Figma (Mobile UI/UX)" }
        ],

        objective: "บริษัท ABC มีสาขามากถึง 10 สาขาทั่วประเทศ ปัญหาเดิมคือระบบรับสมัครงานกระจัดกระจาย เอกสารสูญหาย และการติดตามผลสัมภาษณ์ล่าช้า โปรเจกต์นี้จึงถูกคิดค้นขึ้นเพื่อสร้างระบบศูนย์กลาง (Centralized Platform) ที่เปลี่ยนผ่านกระบวนการทำงานแบบ Manual ให้เป็นดิจิทัล 100%",
        scope: "ครอบคลุมฝั่งผู้สมัครงาน (ค้นหาตำแหน่ง ยื่นเอกสาร เลือกวันสัมภาษณ์ ติดตามผลเรียลไทม์) และฝั่งฝ่ายบุคคล (คัดกรองเรซูเม่ นัดหมาย กรอกคะแนนประเมิน) โดยฉันร่วมวิเคราะห์โครงสร้างหลังบ้านในฐานะ SA และรับหน้าที่หลักออกแบบ Mobile UI/UX ทั้งหมดสำหรับฝั่งผู้สมัคร",
        techStack: ["Context Diagram", "Data Flow Diagram (DFD)", "Swimlane Diagram", "Figma (High-Fidelity Prototype)"],

        story: [
            {
                heading: "🧠 ความยากในเชิงวิเคราะห์ (The Core Challenge)",
                text: "จุดที่ยากที่สุดไม่ใช่ตอนเขียนโค้ดหรือวาดหน้าจอ แต่คือขั้นตอนการทำความเข้าใจ Logic และความสัมพันธ์ของข้อมูล การเปลี่ยนขั้นตอนการทำงานจริงของมนุษย์ให้กลายเป็นเส้นสายเชิงระบบต้องคิดลอจิกให้ครอบคลุม เช่น ข้อมูลการสัมภาษณ์จากกระบวนการบันทึกผลจะไหลไปสู่กระบวนการประกาศผลได้อย่างไร โดยไม่ให้ข้อมูลตกหล่นหรือเกิดคอขวดในระบบ"
            },
            {
                heading: "🎨 จาก Diagram สู่ Reality: ทักษะ UI/UX บน Figma",
                text: "หลังจากทีมวิเคราะห์โครงสร้างจนนิ่งแล้ว ฉันได้นำ Data Flow เหล่านั้นมารังสรรค์เป็นหน้าตาโมบายแอปพลิเคชันที่เน้น User-Centered Design เพื่อให้ผู้สมัครใช้งานง่ายที่สุด ตั้งแต่หน้าค้นหาตำแหน่งงาน หน้ากรอกประวัติและอัปโหลดเรซูเม่ ไปจนถึงหน้าตรวจสอบสถานะผลสัมภาษณ์"
            }
        ],

        architecture: [
            { title: "📊 Analytical & Logical Thinking", text: "มองภาพกระบวนการทำงานที่ซับซ้อน (Business Process) แล้วย่อยออกมาเป็นฟังก์ชันของซอฟต์แวร์ได้อย่างถูกต้อง" },
            { title: "🎨 UI/UX Design (Figma Mastery)", text: "ออกแบบ Wireframe และ High-Fidelity Prototype โดยคำนึงถึง User Journey และการจัดวางองค์ประกอบที่สวยงาม สบายตา" }
        ],

        highlight: "🏆 สามารถส่งมอบชิ้นงานออกแบบระบบและตัวอย่างหน้าจอแอปพลิเคชันที่สมบูรณ์แบบ ได้รับการยอมรับในเรื่องความสอดคล้องระหว่างระบบหลังบ้าน (DFD) และหน้าบ้าน (UI บน Figma) พร้อมได้เรียนรู้กระบวนการแก้ปัญหาตั้งแต่ต้นน้ำจนถึงปลายน้ำ (Root Cause Analysis) ซึ่งเป็นทักษะสำคัญในการทำงานร่วมกับทีม Product และ Engineer ในชีวิตจริง",

        galleryGroups: [
            {
                label: "🗺️ Data Flow Diagram / Swimlane",
                cols: 1,
                portrait: false,
                images: [
                    { src: "project/sa4.jpg", caption: "การออกแบบสถาปัตยกรรมข้อมูลและการไหลของข้อมูล (DFD) ก่อนนำไปพัฒนาจริง" }
                ]
            },
            {
                label: "📱 หน้าจอโมบายแอปพลิเคชัน (Figma)",
                cols: 3,
                portrait: true,
                images: [
                    { src: "project/sa1.png", caption: "หน้าแรกและการค้นหา/คัดกรองตำแหน่งงานตามสาขา" },
                    { src: "project/sa2.png", caption: "หน้ากรอกประวัติและอัปโหลดเรซูเม่" },
                    { src: "project/sa3.png", caption: "หน้าตรวจสอบสถานะและผลการสัมภาษณ์" }
                ]
            }
        ],

        // เงื่อนไข: โปรเจกต์ 3 ต้องมีปุ่ม Figma 1 ปุ่ม
        buttons: [
            { label: "Figma ระบบรับสมัครพนักงาน", icon: "fa-brands fa-figma", link: "https://www.figma.com/design/ArgjbzAnPMo3OZwK6m0C7H/SA-?node-id=2-1653&t=gGgp0GSn3I5vKLrI-1" }
        ]
    },

    // ------------------------------------------------
    // โปรเจกต์ 4: Chatbot — ธีมฟ้าสดใส
    // ------------------------------------------------
    chatbot: {
        theme: "chatbot",
        icon: "🐕",
        tag: "Mini Project · Conversational AI",
        title: "โกลเด้นบัดดี้ Chatbot",
        role: "Conversation Designer & AI Trainer (Dialogflow Developer)",

        quickFacts: [
            { icon: "💬", label: "แพลตฟอร์ม", value: "LINE Official Account" },
            { icon: "🧠", label: "เทคโนโลยี AI", value: "Dialogflow (NLP)" },
            { icon: "🎨", label: "งานออกแบบ", value: "Rich Menu UI/UX" }
        ],

        objective: "โกลเด้น รีทรีฟเวอร์เป็นสายพันธุ์ยอดนิยมแต่ต้องการการดูแลที่เฉพาะเจาะจงสูงมาก ไม่ว่าจะเป็นเรื่องพื้นที่ โรคผิวหนังจากขนหนา 2 ชั้น และการควบคุมอาหาร ผู้เลี้ยงมือใหม่มักขาดความรู้จนเกิดปัญหาตามมา แชทบอตนี้จึงถูกสร้างขึ้นเพื่อเป็น 'ผู้ช่วยส่วนตัวตลอด 24 ชั่วโมง' ที่ให้ข้อมูลถูกต้องทันทีโดยไม่ต้องรอแอดมินมนุษย์มาตอบ",
        scope: "ครอบคลุมการออกแบบ Conversation Flow, การกำหนด Intent และ Training Phrases, การออกแบบ UI/UX บน Rich Menu ของ LINE OA และการจัดหมวดคำตอบให้ครอบคลุมเรื่องความพร้อมของผู้เลี้ยง อาหาร การฝึก และสุขภาพ",
        techStack: ["Dialogflow (NLP)", "Intent & Entity Design", "LINE Messaging API", "UX Writing"],

        story: [
            {
                heading: "🧠 กลไกการทำระบบและการตั้ง Prompt",
                text: "หัวใจสำคัญของโปรเจกต์นี้คือการทำ Natural Language Processing ผ่าน Dialogflow เพื่อให้บอตฉลาดและตอบโต้ได้อย่างเป็นธรรมชาติ ฉันออกแบบและระบุคีย์เวิร์ดอย่างครอบคลุม เพื่อรองรับคำถามที่หลากหลาย เช่น 'อยากเลี้ยงโกลเด้น' หรือ 'ฉันเหมาะที่จะเลี้ยงไหม' จะถูกวิ่งไปที่ Intent สำรวจความพร้อม เพื่อช่วยประเมินเรื่องพื้นที่และเวลาก่อนตัดสินใจเลี้ยง"
            },
            {
                heading: "✍️ Structured Response ที่อ่านง่าย",
                text: "ออกแบบคำตอบให้กระชับ อ่านง่ายบนมือถือ และน่าสนใจ โดยใช้ Bullet Points และไอคอนเน้นย้ำเรื่องสำคัญ เช่น ข้อควรระวังในการอาบน้ำหมาขนหนาเพื่อป้องกันเชื้อรา"
            }
        ],

        architecture: [
            { title: "❤️ Health & Care", text: "ข้อมูลการดูแลสุขภาพ การฉีดวัคซีน และการดูแลขนหนา 2 ชั้นที่เสี่ยงโรคผิวหนัง" },
            { title: "🍖 Food & Nutrition", text: "คำแนะนำอาหารที่เหมาะสมตามช่วงวัย และปริมาณที่พอดีไม่ให้น้ำหนักเกิน" },
            { title: "🎓 Training & Behavior", text: "เทคนิคการฝึกพื้นฐานและการจัดการพลังงานที่สูงของสายพันธุ์นี้" },
            { title: "🏡 Readiness Check", text: "แบบประเมินความพร้อมของผู้เลี้ยง ทั้งเรื่องพื้นที่ เวลา และงบประมาณ" }
        ],

        chatDemo: [
            { role: "user", text: "อยากเลี้ยงโกลเด้น ฉันเหมาะไหม?" },
            { role: "bot", text: "มาสำรวจความพร้อมกันก่อนนะคะ 🐾 ต้องมีเวลาดูแลสม่ำเสมอ มีพื้นที่ให้วิ่งเล่น และพร้อมรับมือขนร่วงที่เยอะเป็นพิเศษค่ะ" },
            { role: "user", text: "ต้องระวังเรื่องอะไรตอนอาบน้ำ?" },
            { role: "bot", text: "ควรเป่าขนให้แห้งสนิททุกครั้งนะคะ เพราะขนหนา 2 ชั้นของโกลเด้นอับชื้นง่าย เสี่ยงเป็นเชื้อราที่ผิวหนังได้ค่ะ 🛁" }
        ],

        highlight: "🏆 สร้างช่องทางเรียนรู้ที่เข้าถึงได้ทุกที่ทุกเวลา ลดช่องว่างของข้อมูลผิดพลาดในการเลี้ยงสัตว์ และได้ฝึกฝนการคิดในมุมมองผู้ใช้งานจริงว่าจะมีพฤติกรรมการพิมพ์ถามอย่างไร พร้อมเข้าใจกระบวนการเทรน AI ให้มีประสิทธิภาพตั้งแต่เริ่มต้นจนใช้งานได้จริงบนแอปพลิเคชันยอดนิยมอย่าง LINE",

        galleryGroups: [
            {
                label: "📱 หน้า Interface และการทดสอบระบบ",
                cols: 2,
                portrait: true,
                images: [
                    { src: "project/chatbot2.png", caption: "หน้าจอทดสอบการตอบกลับของ AI เรื่องการดูแลสุนัข" },
                    { src: "project/chatbot3.png", caption: "หน้าจอทดสอบการตอบกลับของ AI เรื่องสอนให้สุนัขเชื่อง" }
                ]
            }
        ],

        // เงื่อนไข: โปรเจกต์ 4 ไม่ใช้ปุ่ม แต่โชว์ภาพ QR Code ตรงในหน้าเลย
        buttons: [],
        qrInline: true,
        qrTitle: "สแกนเพื่อคุยกับน้องโกลเด้น",
        qrSub: "ทดลองพูดคุยกับแชทบอตได้ทันทีผ่าน LINE"
    }

};


// ===============================
// MODAL RENDERING (ใช้ #modal / #modal-body-content จาก index.html)
// ===============================

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body-content");
const modalContentEl = document.querySelector(".modal-content-premium");

function buildQuickFactsHTML(facts) {
    if (!facts || facts.length === 0) return "";
    return `
        <div class="quick-facts-row">
            ${facts.map(f => `
                <div class="quick-fact-chip">
                    <span class="fact-icon">${f.icon}</span>
                    <span class="fact-label">${f.label}</span>
                    <span class="fact-value">${f.value}</span>
                </div>
            `).join("")}
        </div>
    `;
}

function buildObjectiveScopeHTML(objective, scope) {
    if (!objective && !scope) return "";
    return `
        <div class="objective-scope-grid">
            <div class="os-card">
                <h5>🎯 จุดประสงค์ของโปรเจกต์</h5>
                <p>${objective || "-"}</p>
            </div>
            <div class="os-card">
                <h5>📌 ขอบเขตของโปรเจกต์</h5>
                <p>${scope || "-"}</p>
            </div>
        </div>
    `;
}

function buildTechStackHTML(techStack) {
    if (!techStack || techStack.length === 0) return "";
    return `<div class="tech-stack-tags">${techStack.map(t => `<span>${t}</span>`).join("")}</div>`;
}

function buildStoryHTML(story) {
    if (!story || story.length === 0) return "";
    return `
        <div class="premium-story-section">
            ${story.map(s => `<h3>${s.heading}</h3><p>${s.text}</p>`).join("")}
        </div>
    `;
}

function buildArchitectureHTML(architecture) {
    if (!architecture || architecture.length === 0) return "";
    return `
        <div class="premium-architecture-grid">
            ${architecture.map(a => `
                <div class="architecture-card">
                    <h5>${a.title}</h5>
                    <p>${a.text}</p>
                </div>
            `).join("")}
        </div>
    `;
}

function buildHighlightHTML(highlight) {
    if (!highlight) return "";
    return `
        <div class="premium-summary-box">
            <h4>KEY OUTCOMES & LEARNING</h4>
            <p>${highlight}</p>
        </div>
    `;
}

function buildChatHTML(chatDemo) {
    if (!chatDemo || chatDemo.length === 0) return "";
    const bubbles = chatDemo.map(c => `<div class="bubble ${c.role}">${c.text}</div>`).join("");
    return `
        <div class="premium-story-section">
            <h3>💬 ตัวอย่างบทสนทนาจริง</h3>
            <div class="premium-chat">${bubbles}</div>
        </div>
    `;
}

function buildGalleryGroupsHTML(galleryGroups) {
    if (!galleryGroups || galleryGroups.length === 0) return "";

    return galleryGroups.map(group => {
        const items = group.images.map(img => `
            <figure class="premium-gallery-item">
                <img src="${img.src}" alt="${img.caption}" onerror="this.src='https://via.placeholder.com/400x260?text=Add+Image'">
                <p class="img-caption">${img.caption}</p>
            </figure>
        `).join("");

        const portraitClass = group.portrait ? " portrait" : "";

        return `
            <p class="premium-gallery-group-label">${group.label}</p>
            <div class="premium-gallery cols-${group.cols || 3}${portraitClass}">${items}</div>
        `;
    }).join("");
}

function buildButtonsHTML(buttons) {
    if (!buttons || buttons.length === 0) return "";

    const html = buttons.map(btn => `
        <a href="${btn.link}" target="_blank" class="modal-btn-premium">
            <i class="${btn.icon}"></i> ${btn.label}
        </a>
    `).join("");

    return `<div class="modal-btn-group-premium">${html}</div>`;
}

// แสดงภาพ QR Code ตรงในหน้าเลยแบบเด่นชัด (ใช้กับโปรเจกต์ Chatbot เท่านั้น ไม่ต้องกดปุ่ม)
function buildQRInlineHTML(data) {
    if (!data.qrInline) return "";

    // หมายเหตุ: เปลี่ยนลิงก์ด้านล่างเป็นลิงก์ LINE Official Account จริงของ Bow
    const lineLink = "https://line.me/R/ti/p/@your-line-id";

    return `
        <div class="qr-inline-card">
            <p class="qr-inline-title">📲 ${data.qrTitle || "สแกนเพื่อทดลองใช้งาน"}</p>
            <p class="qr-inline-sub">${data.qrSub || ""}</p>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(lineLink)}"
                 alt="QR Code เพิ่มเพื่อน LINE Chatbot"
                 onclick="openQR()">
            <p class="qr-inline-hint">แตะที่ QR เพื่อดูแบบเต็มจอ</p>
        </div>
    `;
}

function openModal(key) {

    const data = projectDetails[key];
    if (!data) return;

    // เก็บ key ปัจจุบันไว้ให้ QR lightbox อ้างอิงได้
    modal.dataset.currentProject = key;

    // ใส่ธีมสีเฉพาะโปรเจกต์ให้ modal-content-premium
    if (modalContentEl) {
        modalContentEl.className = "modal-content-premium animate-fade-in theme-" + data.theme;
    }

    modalBody.innerHTML = `
        <div class="modal-hero-band">
            <span class="modal-hero-icon">${data.icon}</span>
            <span class="modal-tag-premium">${data.tag}</span>
            <h2 class="modal-title-premium">${data.title}</h2>
            <div class="modal-role-box-premium">
                <span class="role-title">บทบาท:</span> ${data.role}
            </div>
        </div>

        <div class="modal-body-content-inner">

            ${buildQuickFactsHTML(data.quickFacts)}
            ${buildObjectiveScopeHTML(data.objective, data.scope)}
            ${buildTechStackHTML(data.techStack)}

            ${buildStoryHTML(data.story)}
            ${buildArchitectureHTML(data.architecture)}
            ${buildHighlightHTML(data.highlight)}
            ${buildChatHTML(data.chatDemo)}
            ${buildGalleryGroupsHTML(data.galleryGroups)}
            ${buildQRInlineHTML(data)}
            ${buildButtonsHTML(data.buttons)}

        </div>
    `;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    if (modalContentEl) modalContentEl.scrollTop = 0;
}

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
    closeQR();
}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (document.getElementById("qr-lightbox").classList.contains("active")) {
            closeQR();
        } else if (modal.style.display === "flex") {
            closeModal();
        }
    }
});


// ===============================
// QR LIGHTBOX (แตะที่ QR เพื่อดูแบบเต็มจอ)
// ===============================

const qrLightbox = document.getElementById("qr-lightbox");
const qrLightboxBody = document.getElementById("qr-lightbox-body");

function openQR() {
    const key = modal.dataset.currentProject;
    const data = projectDetails[key] || {};

    // หมายเหตุ: เปลี่ยนลิงก์ด้านล่างเป็นลิงก์ LINE Official Account จริงของ Bow
    const lineLink = "https://line.me/R/ti/p/@your-line-id";

    qrLightboxBody.innerHTML = `
        <div class="qr-icon-badge"><i class="fa-solid fa-qrcode"></i></div>
        <h3>${data.qrTitle || "สแกนเพื่อทดลองใช้งาน"}</h3>
        <p class="qr-sub">${data.qrSub || "เปิดกล้อง LINE แล้วสแกน QR Code ด้านล่างได้เลย"}</p>
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(lineLink)}" alt="QR Code เพิ่มเพื่อน LINE Chatbot">
        <p class="qr-hint">หรือเพิ่มเพื่อนผ่านลิงก์ LINE Official Account</p>
    `;

    qrLightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeQR() {
    qrLightbox.classList.remove("active");
    if (modal.style.display === "flex") {
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "";
    }
}

qrLightbox.addEventListener("click", (e) => {
    if (e.target === qrLightbox) {
        closeQR();
    }
});


// ===============================
// INITIAL ANIMATION FIX
// ===============================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

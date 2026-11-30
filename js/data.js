// Dữ liệu các chương học phần Lý thuyết + 4 mức độ bài tập
const chaptersData = [
    {
        id: 1,
        title: "Chương 1: Tổng quan về Java và Kiểu dữ liệu",
        theory: `
            <h3>1. Giới thiệu ngôn ngữ Java</h3>
            <p>Java là ngôn ngữ lập trình hướng đối tượng, hoạt động theo nguyên lý "Viết một lần, chạy mọi nơi" (Write Once, Run Anywhere) nhờ máy ảo JVM.</p>
            <h3>2. Cấu trúc chương trình cơ bản</h3>
            <pre>public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello Java!");\n    }\n}</pre>
        `,
        exercises: [
            { level: 1, levelName: "Mức 1: Dễ", question: "Viết chương trình in ra dòng chữ 'Xin chao Java'.", solution: "System.out.println(\"Xin chao Java\");" },
            { level: 2, levelName: "Mức 2: Trung bình", question: "Nhập vào 2 số nguyên a, b và tính tổng của chúng.", solution: "Scanner sc = new Scanner(System.in);\nint a = sc.nextInt(), b = sc.nextInt();\nSystem.out.println(a + b);" },
            { level: 3, levelName: "Mức 3: Khá", question: "Giải phương trình bậc nhất ax + b = 0.", solution: "if(a == 0) System.out.println(b == 0 ? \"Vo so nghiem\" : \"Vo nghiem\");\nelse System.out.println((double)-b/a);" },
            { level: 4, levelName: "Mức 4: Khó", question: "Kiểm tra một số nguyên dương N nhập từ bàn phím có phải số nguyên tố hay không.", solution: "boolean isPrime = n > 1;\nfor(int i=2; i<=Math.sqrt(n); i++) if(n%i==0) isPrime=false;" }
        ]
    },
    {
        id: 2,
        title: "Chương 2: Cấu trúc điều khiển và Vòng lặp",
        theory: `
            <h3>1. Câu lệnh rẽ nhánh if - else và switch - case</h3>
            <p>Dùng để điều hướng luồng thực thi chương trình dựa trên điều kiện logic (boolean).</p>
            <h3>2. Vòng lặp for, while, do-while</h3>
            <p>Giúp lặp lại một khối lệnh nhiều lần cho đến khi điều kiện dừng được thỏa mãn.</p>
        `,
        exercises: [
            { level: 1, levelName: "Mức 1: Dễ", question: "In ra các số chẵn từ 1 đến 20.", solution: "for(int i=2; i<=20; i+=2) System.out.print(i + \" \");" },
            { level: 2, levelName: "Mức 2: Trung bình", question: "Tính giai thừa của số nguyên dương N.", solution: "long gt = 1;\nfor(int i=1; i<=n; i++) gt *= i;" },
            { level: 3, levelName: "Mức 3: Khá", question: "In ra dãy số Fibonacci gồm N phần tử đầu tiên.", solution: "int f0=0, f1=1;\nfor(int i=0; i<n; i++) { System.out.print(f0+\" \"); int fn=f0+f1; f0=f1; f1=fn; }" },
            { level: 4, levelName: "Mức 4: Khó", question: "Tìm ước chung lớn nhất (UCLN) và bội chung nhỏ nhất (BCNN) của 2 số a, b.", solution: "while(b != 0) { int r = a % b; a = b; b = r; } // UCLN la a" }
        ]
    }
    // Bạn có thể copy khối trên để thêm Chương 3 (Mảng), Chương 4 (OOP)...
];

// Khởi tạo danh sách bài tập thực hành mặc định trong LocalStorage nếu chưa có
const defaultPracticeProblems = [
    {
        id: "BT01",
        title: "Tính tổng hai số nguyên",
        difficulty: "Dễ",
        desc: "Viết hàm/chương trình đọc 2 số nguyên a, b và in ra tổng a + b.",
        assigned: true, // Giáo viên đã chọn giao bài này
        tests: [
            { input: "2 3", output: "5" },
            { input: "-5 10", output: "5" },
            { input: "0 0", output: "0" },
            { input: "100 250", output: "350" },
            { input: "-10 -20", output: "-30" }
        ]
    },
    {
        id: "BT02",
        title: "Kiểm tra số chẵn lẻ",
        difficulty: "Dễ",
        desc: "Nhập vào số nguyên n. In ra 'CHAN' nếu n là số chẵn, ngược lại in 'LE'.",
        assigned: true,
        tests: [
            { input: "4", output: "CHAN" },
            { input: "7", output: "LE" },
            { input: "0", output: "CHAN" },
            { input: "-2", output: "CHAN" },
            { input: "99", output: "LE" }
        ]
    },
    {
        id: "BT03",
        title: "Tìm số lớn nhất trong 3 số",
        difficulty: "Trung bình",
        desc: "Nhập 3 số nguyên a, b, c. In ra số lớn nhất.",
        assigned: true,
        tests: [
            { input: "1 5 3", output: "5" },
            { input: "10 2 8", output: "10" },
            { input: "-1 -5 -3", output: "-1" },
            { input: "7 7 7", output: "7" },
            { input: "12 45 89", output: "89" }
        ]
    }
];

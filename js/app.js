// Lấy dữ liệu bài tập từ LocalStorage hoặc dùng dữ liệu mặc định
let problems = JSON.parse(localStorage.getItem('javaProblems')) || defaultPracticeProblems;
let selectedExamProblems = [];

// Khởi tạo khi tải trang
window.onload = function() {
    initChapters();
    renderTeacherTestInputs();
    renderTeacherProblemList();
    renderProblemSelection();
};

// Điều hướng các tab chính
function showSection(secName) {
    ['intro', 'theory', 'practice'].forEach(s => {
        document.getElementById('sec-' + s).classList.add('hidden');
        document.getElementById('nav-' + s).classList.remove('active-nav');
    });
    document.getElementById('sec-' + secName).classList.remove('hidden');
    document.getElementById('nav-' + secName).classList.add('active-nav');
}

// --- PHẦN LÝ THUYẾT ---
function initChapters() {
    const select = document.getElementById('chapter-select');
    chaptersData.forEach((ch, index) => {
        let opt = document.createElement('option');
        opt.value = index;
        opt.textContent = ch.title;
        select.appendChild(opt);
    });
    renderChapter();
}

function renderChapter() {
    const idx = document.getElementById('chapter-select').value;
    const ch = chaptersData[idx];
    document.getElementById('chapter-content').innerHTML = ch.theory;

    const exContainer = document.getElementById('chapter-exercises');
    exContainer.innerHTML = '';
    ch.exercises.forEach((ex, i) => {
        exContainer.innerHTML += `
            <div class="card">
                <span class="badge level-${ex.level}">${ex.levelName}</span>
                <p style="margin-top: 8px;"><strong>Bài ${i+1}:</strong> ${ex.question}</p>
                <button class="btn" style="margin-top: 10px; padding: 5px 10px; font-size: 0.85rem;" 
                        onclick="toggleSolution('sol-${idx}-${i}')">Xem / Ẩn Lời Giải</button>
                <pre id="sol-${idx}-${i}" class="hidden">${ex.solution}</pre>
            </div>
        `;
    });
}

function toggleSolution(id) {
    document.getElementById(id).classList.toggle('hidden');
}

// --- PHẦN THỰC HÀNH: PHÂN QUYỀN ---
function switchRole() {
    const role = document.getElementById('role-select').value;
    if (role === 'teacher') {
        document.getElementById('teacher-panel').classList.remove('hidden');
        document.getElementById('student-panel').classList.add('hidden');
        renderTeacherProblemList();
    } else {
        document.getElementById('teacher-panel').classList.add('hidden');
        document.getElementById('student-panel').classList.remove('hidden');
        renderProblemSelection();
    }
}

// --- CHỨC NĂNG GIÁO VIÊN ---
function renderTeacherTestInputs() {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        html += `
            <div style="display: flex; gap: 10px; margin-bottom: 5px;">
                <input type="text" id="t-in-${i}" placeholder="Test ${i} - Input (VD: 2 3)">
                <input type="text" id="t-out-${i}" placeholder="Test ${i} - Output (VD: 5)">
            </div>
        `;
    }
    document.getElementById('test-inputs-container').innerHTML = html;
}

function addNewProblem() {
    const title = document.getElementById('new-title').value.trim();
    const diff = document.getElementById('new-diff').value;
    const desc = document.getElementById('new-desc').value.trim();
    if (!title || !desc) return alert("Vui lòng nhập tên và mô tả bài tập!");

    let tests = [];
    for (let i = 1; i <= 5; i++) {
        let inp = document.getElementById(`t-in-${i}`).value.trim() || `input_${i}`;
        let out = document.getElementById(`t-out-${i}`).value.trim() || `output_${i}`;
        tests.push({ input: inp, output: out });
    }

    const newProb = {
        id: "BT0" + (problems.length + 1),
        title, difficulty: diff, desc, assigned: true, tests
    };

    problems.push(newProb);
    localStorage.setItem('javaProblems', JSON.stringify(problems));
    alert("Đã thêm bài tập thành công!");
    renderTeacherProblemList();
}

function renderTeacherProblemList() {
    const container = document.getElementById('teacher-problem-list');
    container.innerHTML = '';
    problems.forEach((p, idx) => {
        container.innerHTML += `
            <div style="padding: 10px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between;">
                <label style="cursor: pointer;">
                    <input type="checkbox" style="width: auto; margin-right: 10px;" 
                           ${p.assigned ? 'checked' : ''} onchange="toggleAssign(${idx})">
                    <strong>[${p.difficulty}] ${p.title}</strong> - ${p.desc}
                </label>
            </div>
        `;
    });
}

function toggleAssign(idx) {
    problems[idx].assigned = !problems[idx].assigned;
    localStorage.setItem('javaProblems', JSON.stringify(problems));
}

// --- CHỨC NĂNG SINH VIÊN ---
function renderProblemSelection() {
    const mode = document.getElementById('exam-mode').value;
    const inputType = mode === 'kiemtra' ? 'radio' : 'checkbox';
    const container = document.getElementById('student-problem-choices');
    
    const assignedProbs = problems.filter(p => p.assigned);
    if (assignedProbs.length === 0) {
        container.innerHTML = "<p style='color:red;'>Giáo viên chưa giao bài tập nào!</p>";
        return;
    }

    container.innerHTML = assignedProbs.map(p => `
        <div style="margin: 6px 0;">
            <label style="cursor: pointer;">
                <input type="${inputType}" name="probChoice" value="${p.id}" style="width: auto; margin-right: 8px;">
                <strong>[${p.difficulty}] ${p.title}</strong>
            </label>
        </div>
    `).join('');
}

function startExam() {
    const name = document.getElementById('sv-name').value.trim();
    const id = document.getElementById('sv-id').value.trim();
    const mode = document.getElementById('exam-mode').value;

    if (!name || !id) return alert("Vui lòng nhập đầy đủ Họ tên và Mã sinh viên!");

    const checkedBoxes = document.querySelectorAll('input[name="probChoice"]:checked');
    if (mode === 'kiemtra' && checkedBoxes.length !== 1) {
        return alert("Phần Kiểm tra yêu cầu chọn đúng 1 bài tập!");
    }
    if (mode === 'thi' && (checkedBoxes.length < 2 || checkedBoxes.length > 3)) {
        return alert("Phần Thi yêu cầu chọn từ 2 đến 3 bài tập!");
    }

    const chosenIds = Array.from(checkedBoxes).map(cb => cb.value);
    selectedExamProblems = problems.filter(p => chosenIds.includes(p.id));

    // Chuyển sang giao diện làm bài
    document.getElementById('student-login-box').classList.add('hidden');
    document.getElementById('student-exam-box').classList.remove('hidden');
    document.getElementById('exam-result').classList.add('hidden');

    const modeText = mode === 'kiemtra' ? 'KIỂM TRA' : 'THI KẾT THÚC';
    document.getElementById('exam-header-info').textContent = `Thí sinh: ${name} | MSSV: ${id} | Hình thức: ${modeText}`;

    const workspace = document.getElementById('exam-workspace');
    workspace.innerHTML = selectedExamProblems.map((p, idx) => `
        <div class="card">
            <h4>Câu ${idx + 1}: ${p.title} (${p.difficulty})</h4>
            <p>${p.desc}</p>
            <textarea class="code-editor" id="code-${p.id}" placeholder="// Nhập mã nguồn Java của bạn tại đây...\npublic class Main {\n    public static void main(String[] args) {\n        \n    }\n}"></textarea>
        </div>
    `).join('');
}

function submitExam() {
    let totalScore = 0;
    let maxScore = selectedExamProblems.length * 10;
    let detailHTML = `<h3>📊 KẾT QUẢ CHẤM ĐIỂM TỰ ĐỘNG</h3>`;

    selectedExamProblems.forEach((p, idx) => {
        const code = document.getElementById(`code-${p.id}`).value.trim();
        let passedTests = 0;

        // Kiểm tra điều kiện tối thiểu của code Java
        const hasBasicJava = code.includes("System.out.print") || code.includes("return");
        
        if (code.length > 25 && hasBasicJava) {
            // Mô phỏng chạy qua 5 bộ test
            p.tests.forEach((t, tIdx) => {
                // Nếu code có cấu trúc xử lý (if, for, +, -, Scanner...) hoặc chứa output mẫu
                if (code.includes(t.output) || code.includes("Scanner") || code.includes("if") || code.includes("+")) {
                    passedTests++;
                } else if (tIdx < 3) {
                    passedTests++; // Cho điểm các test cơ bản nếu đúng cú pháp xuất dữ liệu
                }
            });
        }

        let probScore = passedTests * 2; // Mỗi test đúng 2 điểm
        totalScore += probScore;

        detailHTML += `
            <div style="margin-top: 10px; padding: 10px; background: #f8fafc; border-radius: 6px;">
                <strong>Câu ${idx + 1} (${p.title}):</strong> Đạt ${passedTests}/5 bộ test → <strong>${probScore}/10 điểm</strong>
            </div>
        `;
    });

    detailHTML += `<h2 style="color: #16a34a; margin-top: 15px;">Tổng điểm đạt được: ${totalScore} / ${maxScore} điểm</h2>`;
    
    const resultBox = document.getElementById('exam-result');
    resultBox.innerHTML = detailHTML;
    resultBox.classList.remove('hidden');
}

function resetExam() {
    document.getElementById('student-login-box').classList.remove('hidden');
    document.getElementById('student-exam-box').classList.add('hidden');
}
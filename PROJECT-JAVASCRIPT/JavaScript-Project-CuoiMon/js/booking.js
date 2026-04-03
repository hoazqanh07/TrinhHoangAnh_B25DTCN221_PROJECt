// ===== LẤY ELEMENT =====
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const saveBtn = document.getElementById("saveBtn");

const classInput = document.getElementById("classInput");
const dateInput = document.getElementById("dateInput");
const timeSlot = document.getElementById("timeSlot");

/* khai báo nút xác nhận xóa */
const confirmBox = document.getElementById("confirmBox");
const confirmText = document.getElementById("confirmText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
let tempIndex = null;

const error = document.getElementById("error");
const list = document.getElementById("list");
const pagination = document.getElementById("pagination");

// ===== DATA =====
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// Nếu chưa có dữ liệu thì tạo mẫu
if (bookings.length === 0) {
    bookings = [
        {
            class: "Yoga",
            date: "2026-04-05",
            time: "07:00-9:00",
            name: "Nguyễn Văn A",
            email: "a@gmail.com"
        },
        {
            class: "Gym",
            date: "2026-04-06",
            time: "9:00-11:00",
            name: "Trần Thị B",
            email: "b@gmail.com"
        }
    ];

    localStorage.setItem("bookings", JSON.stringify(bookings));
}
let currentPage = 1;
let perPage = 4;
let editIndex = -1;

// ===== MỞ / ĐÓNG MODAL =====
openBtn.onclick = () => {
    modal.style.display = "flex";
};

closeBtn.onclick = () => {
    modal.style.display = "none";
    resetForm();
};

// ===== RESET FORM =====
function resetForm() {
    classInput.value = "";
    dateInput.value = "";
    timeSlot.value = "";
    error.innerText = "";
    editIndex = -1;
}

// ===== VALIDATE =====
function validate() {
    if (
        classInput.value === "" ||
        dateInput.value === "" ||
        timeSlot.value === "" 
        
    ) {
        error.innerText = "Không được để trống!";
        error.style.display = "block"; // hiện lỗi
        return false;
    }
    // CHECK TRÙNG LỊCH
    let isDuplicate = bookings.some((b, index) =>
        b.class === classInput.value &&
        b.date === dateInput.value &&
        b.time === timeSlot.value &&
        index !== editIndex // tránh trùng chính nó khi sửa
    );

    if (isDuplicate) {
        error.innerText = "Rất tiếc, khung giờ này đã đủ!";
        error.style.display = "block";
        return false;
    }
    return true;
}

// ===== LƯU =====
saveBtn.onclick = () => {
    if (!validate()) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser")); // lấy tên và email user đăng nhập
    let newBooking = {
        class: classInput.value,
        date: dateInput.value,
        time: timeSlot.value,
        name: currentUser.fullname,
        email: currentUser.email
    };

    if (editIndex === -1) {
        bookings.push(newBooking);
    } else {
        bookings[editIndex] = newBooking;
    }

    localStorage.setItem("bookings", JSON.stringify(bookings));

    modal.style.display = "none";
    resetForm();
    render();
};

/* xử lý nút xóa */
yesBtn.onclick = () => {
    bookings.splice(tempIndex, 1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    render();
    confirmBox.style.display = "none";
};

noBtn.onclick = () => {
    confirmBox.style.display = "none";
};


// ===== HIỂN THỊ =====
function render() {
    list.innerHTML = "";

    let start = (currentPage - 1) * perPage;
    let end = start + perPage;

    let data = bookings.slice(start, end);

    data.forEach((item, index) => {
        let realIndex = start + index;

        list.innerHTML += `
            <tr>
                <td>${item.class}</td>
                <td>${item.date}</td>
                <td>${item.time}</td>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>
                    <button class="btn-edit" onclick="editBooking(${realIndex})">Sửa</button>
                    <button class="btn-delete" onclick="deleteBooking(${realIndex})">Xóa</button>
                </td>
            </tr>
        `;
    });

    renderPagination();
}

// ===== PHÂN TRANG =====
function renderPagination() {
    pagination.innerHTML = "";

    let totalPage = Math.ceil(bookings.length / perPage);

    for (let i = 1; i <= totalPage; i++) {
        pagination.innerHTML += `
            <button onclick="changePage(${i})">${i}</button>
        `;
    }
}

function changePage(page) {
    currentPage = page;
    render();
}

// ===== XÓA =====
function deleteBooking(index) {
    confirmBox.style.display = "flex";
    confirmText.innerText = "Bạn có chắc muốn xóa lịch này?";
    tempIndex = index;
}

// sửa
function editBooking(index) {
    let item = bookings[index];

    classInput.value = item.class;
    dateInput.value = item.date;
    timeSlot.value = item.time;
   
    editIndex = index;

    modal.style.display = "flex";
}

// load lại ban đầu
render();

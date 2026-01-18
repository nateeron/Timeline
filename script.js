// ฟังก์ชันสำหรับสร้าง Timeline Item
function createTimelineItem(item) {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.dataset.year = item.year;
    timelineItem.dataset.month = item.month;

    const dateStr = `${item.monthName} ${item.year}`;
    
    const tagsHTML = item.tags.map(tag => 
        `<span class="tag">${tag}</span>`
    ).join('');

    // สร้าง HTML สำหรับรูปภาพหลายรูป (ถ้ามี)
    let imageHTML = '';
    if (item.images && Array.isArray(item.images) && item.images.length > 0) {
        const validImages = item.images.filter(img => img && img.trim() !== '');
        if (validImages.length > 0) {
            const imagesHTML = validImages.map((img, index) => 
                `<div class="timeline-image-item" data-image="${img.replace(/"/g, '&quot;')}" data-title="${item.title.replace(/"/g, '&quot;')}">
                    <img src="${img}" alt="${item.title} - Image ${index + 1}" class="timeline-image" 
                         onerror="this.parentElement.style.display='none'">
                </div>`
            ).join('');
            
            imageHTML = `<div class="timeline-images-grid">
                ${imagesHTML}
            </div>`;
        }
    }

    timelineItem.innerHTML = `
        <div class="timeline-content">
            <div class="timeline-date">${dateStr}</div>
            ${imageHTML}
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-company">🏢 ${item.company}</div>
            <div class="timeline-description">${item.description}</div>
            <div class="timeline-tags">${tagsHTML}</div>
        </div>
    `;

    // เพิ่ม animation delay สำหรับแต่ละ item
    const index = Array.from(document.querySelectorAll('.timeline-item')).length;
    timelineItem.style.animationDelay = `${index * 0.1}s`;

    return timelineItem;
}

// ฟังก์ชันสำหรับสร้าง Year Navigator
function createYearNavigator() {
    const yearList = document.getElementById('yearList');
    yearList.innerHTML = '';

    // ดึงปีทั้งหมดจากข้อมูล (ไม่ซ้ำ)
    const years = [...new Set(workHistoryData.map(item => item.year))].sort((a, b) => b - a);

    years.forEach(year => {
        const yearItem = document.createElement('div');
        yearItem.className = 'year-item';
        yearItem.textContent = year;
        yearItem.dataset.year = year;
        
        // คลิกเพื่อ scroll ไปยังปีนั้น
        yearItem.addEventListener('click', () => {
            scrollToYear(year);
        });

        yearList.appendChild(yearItem);
    });
}

// ฟังก์ชันสำหรับคำนวณตำแหน่ง scroll ที่แม่นยำ
function calculateScrollPosition(element) {
    if (!element) return 0;
    
    const header = document.querySelector('header');
    
    // ใช้ getBoundingClientRect() เพื่อความแม่นยำ
    const elementRect = element.getBoundingClientRect();
    
    // คำนวณตำแหน่ง absolute ของ element (เทียบกับ document)
    const elementTopAbsolute = elementRect.top + window.pageYOffset;
    
    // คำนวณ offset ที่ต้องการ
    const headerHeight = header ? header.offsetHeight : 0;
    const containerPaddingTop = 40; // padding top ของ container
    const extraOffset = 100; // offset เพิ่มเติมเพื่อให้เห็นชัดเจน
    
    // คำนวณตำแหน่ง scroll ที่ต้องการ
    const targetScrollY = elementTopAbsolute - headerHeight - containerPaddingTop - extraOffset;
    
    return Math.max(0, targetScrollY);
}

// ฟังก์ชันสำหรับ scroll ไปยังปีที่เลือก
function scrollToYear(year) {
    const firstItemOfYear = document.querySelector(`.timeline-item[data-year="${year}"]`);
    if (!firstItemOfYear) return;

    // คำนวณตำแหน่ง scroll ที่แม่นยำ
    const targetScrollY = calculateScrollPosition(firstItemOfYear);
    
    // Scroll ไปยังตำแหน่งที่คำนวณได้
    window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth'
    });
    
    // อัปเดต active state หลังจาก scroll เสร็จ
    setTimeout(() => {
        updateActiveYear();
    }, 500);
}

// ฟังก์ชันสำหรับ highlight ปีที่กำลังดู
function updateActiveYear() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const yearItems = document.querySelectorAll('.year-item');
    
    if (timelineItems.length === 0) return;

    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const viewportMiddle = window.innerHeight / 2;

    // หา timeline item ที่อยู่ใกล้ viewport มากที่สุด
    let activeYear = null;
    let closestDistance = Infinity;

    timelineItems.forEach(item => {
        const itemRect = item.getBoundingClientRect();
        const itemTop = itemRect.top;
        const itemBottom = itemRect.bottom;
        const itemMiddle = (itemTop + itemBottom) / 2;
        
        // ตรวจสอบว่า item อยู่ใน viewport หรือไม่
        if (itemTop <= viewportMiddle && itemBottom >= viewportMiddle) {
            const distance = Math.abs(viewportMiddle - itemMiddle);
            if (distance < closestDistance) {
                closestDistance = distance;
                activeYear = parseInt(item.dataset.year);
            }
        }
    });

    // ถ้าไม่เจอ ให้หา item ที่ใกล้ที่สุด
    if (!activeYear) {
        timelineItems.forEach(item => {
            const itemRect = item.getBoundingClientRect();
            const itemMiddle = (itemRect.top + itemRect.bottom) / 2;
            const distance = Math.abs(viewportMiddle - itemMiddle);
            
            if (distance < closestDistance) {
                closestDistance = distance;
                activeYear = parseInt(item.dataset.year);
            }
        });
    }

    // อัปเดต active state
    if (activeYear) {
        yearItems.forEach(item => {
            if (parseInt(item.dataset.year) === activeYear) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
}

// ฟังก์ชันสำหรับแสดง Timeline
function renderTimeline(data = workHistoryData) {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';

    if (data.length === 0) {
        timeline.innerHTML = '<div class="empty-state">ไม่พบข้อมูลในปีที่เลือก</div>';
        return;
    }

    data.forEach(item => {
        const timelineItem = createTimelineItem(item);
        timeline.appendChild(timelineItem);
    });

    // เพิ่ม event listeners สำหรับรูปภาพ
    document.querySelectorAll('.timeline-image-item').forEach((imgItem, index) => {
        imgItem.addEventListener('click', function() {
            // หา timeline item ที่มีรูปภาพนี้
            const timelineItem = this.closest('.timeline-item');
            const allImages = Array.from(timelineItem.querySelectorAll('.timeline-image-item'))
                .map(item => ({
                    src: item.dataset.image,
                    title: item.dataset.title
                }));
            
            // ดึงข้อมูลปีและเดือน
            const year = timelineItem.dataset.year;
            const month = timelineItem.dataset.month;
            const monthName = timelineItem.querySelector('.timeline-date')?.textContent.split(' ')[0] || '';
            
            // หา index ของรูปภาพที่คลิก
            const currentIndex = Array.from(timelineItem.querySelectorAll('.timeline-image-item')).indexOf(this);
            
            openImageModal(allImages, currentIndex, year, monthName);
        });
    });

    // อัปเดต active year หลังจาก render
    setTimeout(updateActiveYear, 100);
}

// ฟังก์ชันสำหรับกรองตามปี
function filterByYear(year) {
    if (!year || year === '') {
        renderTimeline(workHistoryData);
        return;
    }

    const filtered = workHistoryData.filter(item => item.year === parseInt(year));
    renderTimeline(filtered);
}

// ฟังก์ชันสำหรับแสดงทั้งหมด
function showAll() {
    renderTimeline(workHistoryData);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // สร้าง Year Navigator
    createYearNavigator();
    
    // แสดง Timeline เมื่อโหลดหน้า
    renderTimeline();

    // อัปเดต active year เมื่อ scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateActiveYear, 50);
    });

    // ปุ่มแสดงทั้งหมด
    document.getElementById('filterAll').addEventListener('click', () => {
        showAll();
        document.getElementById('filterAll').classList.add('active');
        document.getElementById('filterYear').classList.remove('active');
        document.getElementById('yearInput').value = '';
    });

    // ปุ่มกรองตามปี
    document.getElementById('filterYear').addEventListener('click', () => {
        const year = document.getElementById('yearInput').value;
        if (year) {
            filterByYear(year);
            document.getElementById('filterYear').classList.add('active');
            document.getElementById('filterAll').classList.remove('active');
        } else {
            alert('กรุณาป้อนปีที่ต้องการกรอง');
        }
    });

    // Enter key สำหรับ input ปี
    document.getElementById('yearInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const year = document.getElementById('yearInput').value;
            if (year) {
                filterByYear(year);
                document.getElementById('filterYear').classList.add('active');
                document.getElementById('filterAll').classList.remove('active');
            }
        }
    });
});

// ตัวแปรสำหรับเก็บข้อมูลรูปภาพใน modal
let modalImages = [];
let currentImageIndex = 0;
let modalYear = '';
let modalMonth = '';

// ฟังก์ชันสำหรับเปิดรูปภาพแบบ Modal
function openImageModal(images, startIndex = 0, year = '', month = '') {
    if (!images || images.length === 0) return;
    
    modalImages = images;
    currentImageIndex = startIndex;
    modalYear = year;
    modalMonth = month;
    
    // สร้าง modal ถ้ายังไม่มี
    let modal = document.getElementById('imageModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="closeImageModal()">&times;</button>
                <button class="modal-nav modal-prev" onclick="changeImage(-1)">‹</button>
                <button class="modal-nav modal-next" onclick="changeImage(1)">›</button>
                <img id="modalImage" src="" alt="">
                <div class="modal-title"></div>
                <div class="modal-year"></div>
                <div class="modal-counter"></div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // เพิ่ม keyboard navigation
        document.addEventListener('keydown', handleModalKeyboard);
    }
    
    // แสดงรูปภาพแรก
    updateModalImage();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// ฟังก์ชันสำหรับเปลี่ยนรูปภาพ
function changeImage(direction) {
    if (modalImages.length <= 1) return;
    
    currentImageIndex += direction;
    
    // Loop around
    if (currentImageIndex < 0) {
        currentImageIndex = modalImages.length - 1;
    } else if (currentImageIndex >= modalImages.length) {
        currentImageIndex = 0;
    }
    
    updateModalImage();
}

// ฟังก์ชันสำหรับอัปเดตรูปภาพใน modal
function updateModalImage() {
    if (modalImages.length === 0) return;
    
    const image = modalImages[currentImageIndex];
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.querySelector('.modal-title');
    const modalYearEl = document.querySelector('.modal-year');
    const modalCounter = document.querySelector('.modal-counter');
    const prevBtn = document.querySelector('.modal-prev');
    const nextBtn = document.querySelector('.modal-next');
    
    // อัปเดตรูปภาพ
    modalImage.src = image.src;
    modalImage.alt = image.title;
    
    // อัปเดต title
    if (modalTitle) {
        modalTitle.textContent = image.title;
    }
    
    // อัปเดตปี
    if (modalYearEl) {
        if (modalMonth && modalYear) {
            modalYearEl.textContent = `${modalMonth} ${modalYear}`;
        } else if (modalYear) {
            modalYearEl.textContent = `ปี ${modalYear}`;
        } else {
            modalYearEl.textContent = '';
        }
    }
    
    // อัปเดต counter
    if (modalCounter) {
        modalCounter.textContent = `${currentImageIndex + 1} / ${modalImages.length}`;
    }
    
    // แสดง/ซ่อนปุ่ม navigation
    if (prevBtn) {
        prevBtn.style.display = modalImages.length > 1 ? 'flex' : 'none';
    }
    if (nextBtn) {
        nextBtn.style.display = modalImages.length > 1 ? 'flex' : 'none';
    }
}

// ฟังก์ชันสำหรับจัดการ keyboard navigation
function handleModalKeyboard(e) {
    const modal = document.getElementById('imageModal');
    if (!modal || modal.style.display !== 'flex') return;
    
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        changeImage(-1);
    } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        changeImage(1);
    }
}

// ฟังก์ชันสำหรับปิด Modal
function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        modalImages = [];
        currentImageIndex = 0;
    }
}

// ปิด Modal เมื่อกด ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeImageModal();
    }
});

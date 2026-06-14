// script.js - VIP PRO MAX (Đầy đủ: load config + mở game FF)
document.addEventListener('DOMContentLoaded', () => {
    // Lấy tất cả các nút
    const downloadConfigBtn = document.querySelector('#downloadConfig');
    const startVipBtn = document.querySelector('#startVip');
    const changeSFFBtn = document.querySelector('#changeSFF');
    const saveIniBtn = document.querySelector('#saveIni');
    const saveJsBtn = document.querySelector('#saveJs');
    const saveCssBtn = document.querySelector('#saveCss');
    
    // ========== TẢI CONFIG (CHỌN FILE VÀ LOAD) ==========
    if(downloadConfigBtn) {
        downloadConfigBtn.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = '.ini,.conf,.txt,.cfg,.json';
            fileInput.style.display = 'none';
            
            fileInput.addEventListener('change', (event) => {
                const file = event.target.files[0];
                if(!file) return;
                
                showToast(`📂 Đang load: ${file.name}`, '#D4AF37');
                
                const reader = new FileReader();
                reader.onload = (e) => {
                    const content = e.target.result;
                    // Lưu config vào localStorage
                    localStorage.setItem('vip_config_content', content);
                    localStorage.setItem('vip_config_name', file.name);
                    
                    showToast(`✅ Đã load config "${file.name}" thành công!`, '#4CAF50');
                    console.log('[CONFIG] Nội dung file:', content);
                    
                    // Hiển thị popup preview config
                    showConfigPreview(content, file.name);
                };
                reader.onerror = () => {
                    showToast('❌ Lỗi đọc file!', '#f44336');
                };
                reader.readAsText(file, 'UTF-8');
            });
            
            document.body.appendChild(fileInput);
            fileInput.click();
            document.body.removeChild(fileInput);
        });
    }
    
    // ========== START VIP - MỞ GAME FREE FIRE ==========
    if(startVipBtn) {
        startVipBtn.addEventListener('click', () => {
            // Hiệu ứng nhấp nháy gold
            startVipBtn.style.transform = 'scale(0.98)';
            setTimeout(() => {
                startVipBtn.style.transform = '';
            }, 150);
            
            showToast('⚡ KÍCH HOẠT VIP PRO MAX', '#FFD966');
            
            // Phát hiện thiết bị
            const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
            const isAndroid = /Android/i.test(navigator.userAgent);
            const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
            
            if(isMobile) {
                // Trên điện thoại: mở game FF
                if(isAndroid) {
                    const intentUrl = `intent://home#Intent;scheme=freefire;package=com.dts.freefireth;end`;
                    window.location.href = intentUrl;
                    setTimeout(() => {
                        window.location.href = 'market://details?id=com.dts.freefireth';
                    }, 1000);
                } 
                else if(isIOS) {
                    window.location.href = 'freefire://';
                    setTimeout(() => {
                        window.open('https://apps.apple.com/app/free-fire-battlegrounds/id1300146617', '_blank');
                    }, 800);
                }
            } 
            else {
                showToast('💻 PC: Mở trang Free Fire (chơi qua Emulator)', '#c9ae5c');
                window.open('https://ff.garena.com/', '_blank');
                window.open('https://www.bluestacks.com/vn/free-fire-on-pc.html', '_blank');
            }
            
            console.log('[VIP] Start + Mở Free Fire');
            simulateVipStart();
        });
    }
    
    // ========== ĐỔI SẢNH FF (Free Fire) ==========
    if(changeSFFBtn) {
        changeSFFBtn.addEventListener('click', () => {
            const rooms = ['Sảnh Chính', 'Sảnh Ranked', 'Sảnh Sinh Tồn', 'Sảnh Xếp Hạng Cao', 'Clash Squad'];
            const randomRoom = rooms[Math.floor(Math.random() * rooms.length)];
            showToast(`🔄 Đã chuyển sang ${randomRoom}`, '#c9ae5c');
            
            changeSFFBtn.style.background = 'linear-gradient(98deg, #1e2635, #151e2c)';
            setTimeout(() => {
                changeSFFBtn.style.background = '';
            }, 200);
        });
    }
    
    // ========== LƯU .INI ==========
    if(saveIniBtn) {
        saveIniBtn.addEventListener('click', () => {
            const iniData = `; VIP PRO MAX Settings
[Settings]
AutoAim=1
EspLine=1
HeadshotMode=Ultra
AntiBan=Enable
MapHack=Full
[Account]
Priority=High
SaveDate=${new Date().toLocaleString()}
`;
            downloadFile(iniData, 'config_backup.ini', 'text/plain');
            showToast('💾 Đã lưu file .INI', '#9bb8e0');
        });
    }
    
    // ========== LƯU .JS ==========
    if(saveJsBtn) {
        saveJsBtn.addEventListener('click', () => {
            const jsCode = `// VIP PRO MAX - JavaScript Injection
(function() {
    console.log("VIP Script Loaded");
    function enhanceGameplay() {
        return { status: "active", version: "pro_max" };
    }
    window.vipApi = enhanceGameplay();
})();
`;
            downloadFile(jsCode, 'vip_script.js', 'application/javascript');
            showToast('📜 Đã lưu file .JS', '#e2c28b');
        });
    }
    
    // ========== LƯU .CSS ==========
    if(saveCssBtn) {
        saveCssBtn.addEventListener('click', () => {
            const cssCode = `/* VIP PRO MAX Style Override */
.vip-ui {
    background: radial-gradient(circle at 20% 30%, #1a1f2e, #0b0f18);
    border: 1px solid gold;
    border-radius: 28px;
    box-shadow: 0 0 15px rgba(212,175,55,0.5);
}
.vip-button {
    background: linear-gradient(145deg, #2a2f3f, #161c2a);
    color: #ffdf99;
    font-weight: bold;
    transition: 0.2s;
}
`;
            downloadFile(cssCode, 'vip_style.css', 'text/css');
            showToast('🎨 Đã lưu file .CSS', '#b5cf9e');
        });
    }
    
    // ========== Helper: Tải file xuống ==========
    function downloadFile(content, fileName, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
    
    // ========== Toast thông báo ==========
    function showToast(message, colorHex = '#D4AF37') {
        const oldToast = document.querySelector('.vip-toast');
        if(oldToast) oldToast.remove();
        
        const toast = document.createElement('div');
        toast.className = 'vip-toast';
        toast.innerText = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #0b0f1cee;
            backdrop-filter: blur(20px);
            color: #fff6e5;
            padding: 12px 26px;
            border-radius: 60px;
            font-weight: 600;
            font-size: 15px;
            border-left: 5px solid ${colorHex};
            border-right: 1px solid ${colorHex}80;
            box-shadow: 0 8px 20px rgba(0,0,0,0.5);
            z-index: 9999;
            font-family: inherit;
            letter-spacing: 0.5px;
            white-space: nowrap;
            animation: slideUp 0.3s ease;
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 400);
        }, 2200);
    }
    
    // ========== Hiển thị preview config (popup) ==========
    function showConfigPreview(content, fileName) {
        const oldModal = document.querySelector('.config-modal');
        if(oldModal) oldModal.remove();
        
        const modal = document.createElement('div');
        modal.className = 'config-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.85);
            backdrop-filter: blur(8px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.2s ease;
        `;
        
        modal.innerHTML = `
            <div style="
                background: #0f1322;
                border-radius: 28px;
                width: 90%;
                max-width: 500px;
                max-height: 80vh;
                border: 1px solid #D4AF37;
                box-shadow: 0 20px 40px rgba(0,0,0,0.5);
                overflow: hidden;
            ">
                <div style="
                    background: linear-gradient(135deg, #1a1f2e, #0e121c);
                    padding: 16px 20px;
                    border-bottom: 1px solid #D4AF37;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                ">
                    <span style="color: #FFD966; font-weight: bold; font-size: 18px;">📄 ${escapeHtml(fileName)}</span>
                    <button id="closeModalBtn" style="
                        background: none;
                        border: none;
                        color: #fff;
                        font-size: 28px;
                        cursor: pointer;
                        padding: 0 8px;
                        line-height: 1;
                    ">&times;</button>
                </div>
                <div style="
                    padding: 20px;
                    overflow: auto;
                    max-height: 50vh;
                    background: #080c16;
                ">
                    <pre style="
                        color: #b9c7d9;
                        font-family: 'Courier New', monospace;
                        font-size: 12px;
                        white-space: pre-wrap;
                        word-wrap: break-word;
                        margin: 0;
                        line-height: 1.5;
                    ">${escapeHtml(content.substring(0, 3000))}${content.length > 3000 ? '\n\n... (còn nữa)' : ''}</pre>
                </div>
                <div style="
                    padding: 16px 20px;
                    border-top: 1px solid #2a2f3f;
                    display: flex;
                    gap: 12px;
                    justify-content: flex-end;
                ">
                    <button id="applyConfigBtn" style="
                        background: linear-gradient(98deg, #D4AF37, #B88A1A);
                        border: none;
                        padding: 10px 24px;
                        border-radius: 40px;
                        color: #0a0f1e;
                        font-weight: bold;
                        cursor: pointer;
                        transition: 0.2s;
                    " onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">ÁP DỤNG CONFIG</button>
                    <button id="closeModalBtn2" style="
                        background: #1e2436;
                        border: none;
                        padding: 10px 24px;
                        border-radius: 40px;
                        color: #fff;
                        cursor: pointer;
                        transition: 0.2s;
                    " onmouseover="this.style.background='#2a3045'" onmouseout="this.style.background='#1e2436'">ĐÓNG</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        const closeModal = () => modal.remove();
        modal.querySelector('#closeModalBtn')?.addEventListener('click', closeModal);
        modal.querySelector('#closeModalBtn2')?.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if(e.target === modal) closeModal();
        });
        
        modal.querySelector('#applyConfigBtn')?.addEventListener('click', () => {
            showToast('⚙️ Đã áp dụng config thành công!', '#D4AF37');
            console.log('[CONFIG] Applied:', content);
            closeModal();
        });
    }
    
    // ========== Hiệu ứng start VIP ==========
    function simulateVipStart() {
        const container = document.querySelector('.container');
        if(container) {
            container.style.transition = 'box-shadow 0.2s';
            container.style.boxShadow = '0 0 0 2px rgba(212,175,55,0.5), 0 25px 45px black';
            setTimeout(() => {
                container.style.boxShadow = '';
            }, 500);
        }
    }
    
    // ========== Helper: Escape HTML ==========
    function escapeHtml(str) {
        if(!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            if(m === '&') return '&amp;';
            if(m === '<') return '&lt;';
            if(m === '>') return '&gt;';
            return m;
        });
    }
    
    // ========== Hiệu ứng ripple khi nhấn nút ==========
    const allBtns = document.querySelectorAll('.action-btn');
    allBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = btn.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '40px';
            ripple.style.height = '40px';
            ripple.style.backgroundColor = 'rgba(212,175,55,0.4)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.transition = 'transform 0.4s ease-out, opacity 0.4s';
            ripple.style.pointerEvents = 'none';
            ripple.style.left = `${e.clientX - rect.left - 20}px`;
            ripple.style.top = `${e.clientY - rect.top - 20}px`;
            ripple.style.zIndex = '5';
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(ripple);
            setTimeout(() => {
                ripple.style.transform = 'scale(6)';
                ripple.style.opacity = '0';
            }, 20);
            setTimeout(() => ripple.remove(), 400);
        });
    });
});
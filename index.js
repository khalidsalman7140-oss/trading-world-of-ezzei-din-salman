// ========================================
// 📦 JavaScript خاص بتحميل الكورسات
// موقع عزالدين سلمان - عالم التداول
// ========================================

// ===== بيانات الكورسات =====
const coursesData = {
    beginner: {
        title: "دورة المبتدئ في التداول",
        description: "أساسيات التداول من الصفر",
        files: [
            {
                name: "01-مقدمة_في_التداول.pdf",
                size: "2.5 MB",
                type: "pdf",
                icon: "📕",
                content: "مقدمة شاملة في عالم التداول والأسواق المالية"
            },
            {
                name: "02-الشموع_اليابانية.pdf",
                size: "3.1 MB",
                type: "pdf",
                icon: "📗",
                content: "دليل شامل للشموع اليابانية وأنماطها"
            },
            {
                name: "03-الدعم_والمقاومة.pdf",
                size: "2.8 MB",
                type: "pdf",
                icon: "📘",
                content: "شرح تفصيلي للدعم والمقاومة وكيفية رسمها"
            },
            {
                name: "04-تمارين_عملية.xlsx",
                size: "1.2 MB",
                type: "excel",
                icon: "📊",
                content: "تمارين عملية على الدروس"
            }
        ]
    },
    intermediate: {
        title: "دورة المتوسط",
        description: "المؤشرات والأنماط",
        files: [
            {
                name: "01-المؤشرات_الفنية.pdf",
                size: "4.2 MB",
                type: "pdf",
                icon: "📕",
                content: "شرح المؤشرات الفنية الرئيسية"
            },
            {
                name: "02-أنماط_الرسم_البياني.pdf",
                size: "3.8 MB",
                type: "pdf",
                icon: "📗",
                content: "أنماط الرسم البياني الكلاسيكية"
            },
            {
                name: "03-فيبوناتشي.pdf",
                size: "2.9 MB",
                type: "pdf",
                icon: "📘",
                content: "نسب فيبوناتشي وتطبيقاتها"
            }
        ]
    },
    advanced: {
        title: "دورة المتقدم",
        description: "موجات إليوت وعلم النفس",
        files: [
            {
                name: "01-موجات_إليوت.pdf",
                size: "5.1 MB",
                type: "pdf",
                icon: "📕",
                content: "نظرية موجات إليوت بالتفصيل"
            },
            {
                name: "02-علم_نفس_التداول.pdf",
                size: "3.5 MB",
                type: "pdf",
                icon: "📗",
                content: "التحكم في المشاعر والانضباط"
            },
            {
                name: "03-إدارة_رأس_المال.pdf",
                size: "2.7 MB",
                type: "pdf",
                icon: "📘",
                content: "قواعد إدارة رأس المال والمخاطر"
            }
        ]
    },
    professional: {
        title: "دورة المحترف",
        description: "التداول الخوارزمي والتحليل الأساسي",
        files: [
            {
                name: "01-التداول_الخوارزمي.pdf",
                size: "6.3 MB",
                type: "pdf",
                icon: "📕",
                content: "برمجة روبوتات التداول"
            },
            {
                name: "02-التحليل_الأساسي.pdf",
                size: "4.8 MB",
                type: "pdf",
                icon: "📗",
                content: "التحليل الأساسي المتقدم"
            },
            {
                name: "03-استراتيجيات_متقدمة.pdf",
                size: "5.5 MB",
                type: "pdf",
                icon: "📘",
                content: "استراتيجيات تداول احترافية"
            },
            {
                name: "04-قوالب_تداول.xlsx",
                size: "2.1 MB",
                type: "excel",
                icon: "📊",
                content: "قوالب Excel للتداول"
            },
            {
                name: "05-كود_روبوت_تداول.mq4",
                size: "0.8 MB",
                type: "code",
                icon: "💻",
                content: "كود جاهز لروبوت تداول MT4"
            }
        ]
    }
};

// ===== تحميل كورس كامل =====
function downloadCourse(level) {
    const course = coursesData[level];
    if (!course) {
        showNotification('⚠️ الكورس غير موجود');
        return;
    }

    // إنشاء نافذة التحميل
    createDownloadModal(course);
}

// ===== إنشاء نافذة التحميل =====
function createDownloadModal(course) {
    // إزالة أي نافذة سابقة
    const existing = document.getElementById('downloadModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'downloadModal';
    modal.className = 'download-modal';
    modal.innerHTML = `
        <div class="download-modal-overlay" onclick="closeDownloadModal()"></div>
        <div class="download-modal-content">
            <div class="download-modal-header">
                <div class="download-modal-icon">📦</div>
                <div>
                    <h3>${course.title}</h3>
                    <p>${course.description} - ${course.files.length} ملفات</p>
                </div>
                <button class="download-modal-close" onclick="closeDownloadModal()">✕</button>
            </div>

            <div class="download-modal-files">
                ${course.files.map((file, index) => `
                    <div class="download-file-item" id="file-${index}">
                        <div class="file-icon">${file.icon}</div>
                        <div class="file-info">
                            <h4>${file.name}</h4>
                            <p>${file.content} • ${file.size}</p>
                        </div>
                        <button class="file-download-btn" onclick="downloadSingleFile(${index}, '${level}')">
                            تحميل 📥
                        </button>
                        <div class="file-progress" id="progress-${index}">
                            <div class="file-progress-bar" id="progressBar-${index}"></div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="download-modal-footer">
                <button class="download-all-btn" onclick="downloadAllFiles('${level}')">
                    تحميل الكل 📦
                </button>
                <button class="download-modal-cancel" onclick="closeDownloadModal()">
                    إلغاء
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // تأثير الدخول
    setTimeout(() => {
        modal.querySelector('.download-modal-content').classList.add('show');
    }, 10);
}

// ===== إغلاق نافذة التحميل =====
function closeDownloadModal() {
    const modal = document.getElementById('downloadModal');
    if (modal) {
        modal.querySelector('.download-modal-content').classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// ===== تحميل ملف واحد =====
function downloadSingleFile(fileIndex, level) {
    const course = coursesData[level];
    const file = course.files[fileIndex];
    const progressEl = document.getElementById(`progress-${fileIndex}`);
    const progressBar = document.getElementById(`progressBar-${fileIndex}`);

    // إظهار شريط التقدم
    progressEl.style.display = 'block';

    // محاكاة التحميل
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);

            // إنشاء ملف للتحميل
            createAndDownloadFile(file);

            // تحديث الزر
            const btn = progressEl.parentElement.querySelector('.file-download-btn');
            btn.textContent = '✅ تم التحميل';
            btn.style.background = 'rgba(16, 185, 129, 0.3)';
            btn.style.color = '#10b981';
            btn.disabled = true;

            showNotification(`✅ تم تحميل ${file.name}`);

            // حفظ في سجل التحميلات
            saveDownloadHistory(file, level);
        }
        progressBar.style.width = progress + '%';
    }, 200);
}

// ===== تحميل الكل =====
function downloadAllFiles(level) {
    const course = coursesData[level];

    course.files.forEach((file, index) => {
        setTimeout(() => {
            downloadSingleFile(index, level);
        }, index * 1500);
    });

    showNotification(`📦 جاري تحميل ${course.files.length} ملفات...`);
}

// ===== إنشاء وتحميل الملف =====
function createAndDownloadFile(file) {
    let content = '';

    switch (file.type) {
        case 'pdf':
            content = generatePDFContent(file);
            downloadAsFile(content, file.name, 'text/plain');
            break;
        case 'excel':
            content = generateExcelContent(file);
            downloadAsFile(content, file.name, 'text/csv');
            break;
        case 'code':
            content = generateCodeContent(file);
            downloadAsFile(content, file.name, 'text/plain');
            break;
        default:
            content = generatePDFContent(file);
            downloadAsFile(content, file.name, 'text/plain');
    }
}

// ===== توليد محتوى PDF =====
function generatePDFContent(file) {
    return `
========================================
  موقع عزالدين سلمان - عالم التداول
  ${file.name}
========================================

${file.content}

---

هذا الملف جزء من دورات عزالدين سلمان التعليمية.
للمزيد من المعلومات:
📱 واتساب: 773806895
📧 البريد: ezaldin.salman@gmail.com
🌐 الموقع: ezaldin-salman.com

========================================
  © 2026 عزالدين سلمان - جميع الحقوق محفوظة
========================================
    `.trim();
}

// ===== توليد محتوى Excel =====
function generateExcelContent(file) {
    return `التاريخ,نوع الصفقة,الزوج,سعر الدخول,وقف الخسارة,الهدف,النتيجة,الملاحظات
2026-01-15,شراء,EUR/USD,1.0876,1.0850,1.0920,+44 نقطة,صفقة ناجحة
2026-01-16,بيع,GBP/USD,1.2654,1.2680,1.2600,+54 نقطة,صفقة ناجحة
2026-01-17,شراء,USD/JPY,154.32,154.00,155.00,-32 نقطة,وقف خسارة
`;
}

// ===== توليد محتوى الكود =====
function generateCodeContent(file) {
    return `//+------------------------------------------------------------------+
//|                                              Expert Advisor.mq4 |
//|                                    موقع عزالدين سلمان للتداول  |
//+------------------------------------------------------------------+
#property copyright "عزالدين سلمان"
#property link      "https://ezaldin-salman.com"

extern double LotSize = 0.01;
extern int    StopLoss = 50;
extern int    TakeProfit = 100;
extern int    MagicNumber = 123456;

int OnInit()
{
    Print("Expert Advisor by عز الدين سلمان");
    return(INIT_SUCCEEDED);
}

void OnTick()
{
    // استراتيجية التداول
    double ma_fast = iMA(NULL, 0, 50, 0, MODE_SMA, PRICE_CLOSE, 0);
    double ma_slow = iMA(NULL, 0, 200, 0, MODE_SMA, PRICE_CLOSE, 0);
    
    if(ma_fast > ma_slow && OrdersTotal() == 0)
    {
        OrderSend(Symbol(), OP_BUY, LotSize, Ask, 3, 
                  Ask - StopLoss * Point, Ask + TakeProfit * Point,
                  "Buy Order", MagicNumber, 0, clrGreen);
    }
    else if(ma_fast < ma_slow && OrdersTotal() == 0)
    {
        OrderSend(Symbol(), OP_SELL, LotSize, Bid, 3,
                  Bid + StopLoss * Point, Bid - TakeProfit * Point,
                  "Sell Order", MagicNumber, 0, clrRed);
    }
}
`;
}

// ===== تحميل الملف =====
function downloadAsFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ===== حفظ سجل التحميلات =====
function saveDownloadHistory(file, level) {
    let history = JSON.parse(localStorage.getItem('ezaldin_downloads') || '[]');
    history.unshift({
        fileName: file.name,
        course: level,
        date: new Date().toISOString(),
        size: file.size
    });
    localStorage.setItem('ezaldin_downloads', JSON.stringify(history));
}

// ===== عرض سجل التحميلات =====
function showDownloadHistory() {
    const history = JSON.parse(localStorage.getItem('ezaldin_downloads') || '[]');

    if (history.length === 0) {
        showNotification('📭 لا توجد تحميلات سابقة');
        return;
    }

    const modal = document.createElement('div');
    modal.className = 'download-modal';
    modal.id = 'historyModal';
    modal.innerHTML = `
        <div class="download-modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="download-modal-content">
            <div class="download-modal-header">
                <div class="download-modal-icon">📜</div>
                <div>
                    <h3>سجل التحميلات</h3>
                    <p>${history.length} تحميل سابق</p>
                </div>
                <button class="download-modal-close" onclick="this.closest('.download-modal').remove()">✕</button>
            </div>
            <div class="download-modal-files">
                ${history.map(item => `
                    <div class="download-file-item">
                        <div class="file-icon">📄</div>
                        <div class="file-info">
                            <h4>${item.fileName}</h4>
                            <p>${item.course} • ${item.size} • ${new Date(item.date).toLocaleDateString('ar')}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => {
        modal.querySelector('.download-modal-content').classList.add('show');
    }, 10);
}

// ===== CSS للنافذة المنبثقة =====
function injectDownloadModalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .download-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .download-modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
        }

        .download-modal-content {
            position: relative;
            background: rgba(10, 10, 26, 0.98);
            border: 1px solid rgba(0, 245, 255, 0.2);
            border-radius: 25px;
            width: 100%;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.9) translateY(20px);
            opacity: 0;
            transition: all 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .download-modal-content.show {
            transform: scale(1) translateY(0);
            opacity: 1;
        }

        .download-modal-header {
            padding: 25px 30px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .download-modal-icon {
            width: 50px;
            height: 50px;
            border-radius: 15px;
            background: linear-gradient(135deg, rgba(0, 245, 255, 0.15), rgba(124, 58, 237, 0.15));
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
        }

        .download-modal-header h3 {
            font-size: 20px;
            color: #fff;
            margin-bottom: 3px;
        }

        .download-modal-header p {
            font-size: 14px;
            color: #888;
        }

        .download-modal-close {
            position: absolute;
            top: 20px;
            left: 20px;
            width: 35px;
            height: 35px;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #888;
            font-size: 18px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }

        .download-modal-close:hover {
            background: rgba(239, 68, 68, 0.2);
            border-color: var(--red);
            color: var(--red);
        }

        .download-modal-files {
            padding: 20px 30px;
        }

        .download-file-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 12px;
            margin-bottom: 10px;
            transition: all 0.3s ease;
        }

        .download-file-item:hover {
            background: rgba(0, 245, 255, 0.03);
            border-color: rgba(0, 245, 255, 0.1);
        }

        .file-icon {
            font-size: 28px;
            flex-shrink: 0;
        }

        .file-info {
            flex: 1;
        }

        .file-info h4 {
            font-size: 15px;
            color: #fff;
            margin-bottom: 3px;
        }

        .file-info p {
            font-size: 12px;
            color: #777;
        }

        .file-download-btn {
            padding: 8px 18px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border: none;
            border-radius: 8px;
            color: #fff;
            font-family: 'Cairo', sans-serif;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            flex-shrink: 0;
        }

        .file-download-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 15px rgba(0, 245, 255, 0.3);
        }

        .file-progress {
            display: none;
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 2px;
            margin-top: 8px;
            overflow: hidden;
        }

        .file-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, var(--primary), var(--green));
            border-radius: 2px;
            transition: width 0.3s ease;
            width: 0%;
        }

        .download-modal-footer {
            padding: 20px 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            display: flex;
            gap: 12px;
            justify-content: center;
        }

        .download-all-btn {
            padding: 12px 30px;
            background: linear-gradient(135deg, var(--gold), #f59e0b);
            border: none;
            border-radius: 12px;
            color: #000;
            font-family: 'Cairo', sans-serif;
            font-size: 15px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .download-all-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 20px rgba(245, 158, 11, 0.3);
        }

        .download-modal-cancel {
            padding: 12px 30px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            color: #888;
            font-family: 'Cairo', sans-serif;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .download-modal-cancel:hover {
            background: rgba(255, 255, 255, 0.1);
            color: #fff;
        }

        @media (max-width: 768px) {
            .download-modal-content {
                max-height: 90vh;
                border-radius: 20px;
            }

            .download-modal-header {
                padding: 20px;
            }

            .download-modal-files {
                padding: 15px 20px;
            }

            .download-file-item {
                flex-wrap: wrap;
            }

            .file-download-btn {
                width: 100%;
                text-align: center;
                margin-top: 10px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== تهيئة =====
function initDownloadSystem() {
    injectDownloadModalStyles();

    // إضافة أزرار التحميل للكورسات
    addDownloadButtons();
}

// ===== إضافة أزرار التحميل =====
function addDownloadButtons() {
    const coursePanels = document.querySelectorAll('.course-panel');

    coursePanels.forEach((panel, index) => {
        const levels = ['beginner', 'intermediate', 'advanced', 'professional'];
        const level = levels[index];

        // إنشاء زر التحميل
        const downloadBtn = document.createElement('div');
        downloadBtn.className = 'course-download-section';
        downloadBtn.style.cssText = `
            text-align: center;
            padding: 30px 0 10px;
        `;
        downloadBtn.innerHTML = `
            <button class="btn btn-gold" onclick="downloadCourse('${level}')" style="
                padding: 14px 40px;
                border-radius: 15px;
                font-size: 17px;
                font-weight: 700;
                font-family: 'Cairo', sans-serif;
                cursor: pointer;
                background: linear-gradient(135deg, #ffd700, #f59e0b);
                color: #000;
                border: none;
                transition: all 0.3s ease;
                box-shadow: 0 10px 40px rgba(245, 158, 11, 0.3);
                display: inline-flex;
                align-items: center;
                gap: 10px;
            ">
                📦 تحميل الكورس الكامل
            </button>
            <p style="
                font-size: 13px;
                color: #666;
                margin-top: 10px;
            ">
                يحتوي على جميع الملفات والتمارين
            </p>
        `;

        panel.appendChild(downloadBtn);
    });
}

// ===== تحميل عند الضغط على ESC =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeDownloadModal();
    }
});

// ===== تشغيل عند تحميل الصفحة =====
document.addEventListener('DOMContentLoaded', () => {
    initDownloadSystem();
});

// إذا كان DOM جاهز بالفعل
if (document.readyState !== 'loading') {
    initDownloadSystem();
}
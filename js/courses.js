const coursesData = {
    'cyber': [
        {
            id: 'cs-python',
            title: 'دورة بايثون (Python)',
            icon: 'fab fa-python',
            description: 'دورة شاملة لتعلم لغة بايثون من الصفر',
            videos: [
                { title: 'المقدمة والبرامج المطلوبة', url: '../Courses/CS/python/01.دورة لغة بايثون 1 -  تعلم البرمجة بطريقة سهلة والبرامج المطلوبة.mp4' },
                { title: 'المتغيرات والأرقام', url: '../Courses/CS/python/02.دورة لغة بايثون 2 - تعلم البرمجة بطريقة سهلة [المتغيرات والأرقام].mp4' },
                { title: 'دالة المقارنة IF و Input', url: '../Courses/CS/python/03.دورة لغة بايثون 3 - تعلم البرمجة بطريقة سهلة دالة المقارنة I F و دالة الاخال input.mp4' },
                { title: 'التكرار For والسلاسل النصية', url: '../Courses/CS/python/04.دورة لغة بايثون 4 - تعلم البرمجة بطريقة سهلة  دالة التكرار For والسلاسل النصية.mp4' },
                { title: 'القواميس (Dictionaries)', url: '../Courses/CS/python/07.دورة لغة بايثون 7 - تعلم البرمجة بطريقة سهلة  القواميس [Dictionary].mp4' },
                { title: 'الوحدات (Modules)', url: '../Courses/CS/python/08.دورة لغة بايثون 8 -تعلم البرمجة بطريقة سهلة  الوحدات Modules.mp4' },
                { title: 'مشروع إنشاء باسووردات', url: '../Courses/CS/python/09.دورة لغة بايثون 9 - طريقة فتح ملف لأنشاء باسووردات والتخمين عليها.mp4' },
                { title: 'مشروع تاريخ الميلاد (Datetime)', url: '../Courses/CS/python/10.دورة لغة بايثون 10 - تصميم سكريبت  تاريخ الميلاد والتوقيت باستعمال ملف [Datetime].mp4' },
                { title: 'لعبة أين الشبح', url: '../Courses/CS/python/12.تصميم لعبة بسيطة (اين الشبح)  بلغة بايثون للمبتدئيين -- تطبيق ما تعلمناه ---.mp4' },
                { title: 'مشروع اختبار الاختراق', url: '../Courses/CS/python/14.تصميم سكريبت لاختبار اختراق اي بريد الكتروني للمبتدئيين و هو تطبيق لما درسناه بلغة بايثون.mp4' },
                { title: 'مراجعة شاملة', url: '../Courses/CS/python/15.دورة لغة بايثون [11] - مراجعة لما درسناه الى حدود الساعة في لغة بايثون.mp4' },
                { title: 'الدوال (Functions)', url: '../Courses/CS/python/16.دورة لغة بايثون [12] - شرح الدوال أو Functions بشكل مبسط جدا.mp4' },
                { title: 'تتمة الدوال', url: '../Courses/CS/python/17.دورة لغة بايثون [13] -  تتمة الدوال وكيف تستعملها لبناء برنامج متناسق.mp4' },
                { title: 'مشروع: التعرف على المستخدم', url: '../Courses/CS/python/18.دورة لغة بايثون [14] - اضافة خاصية التعرف على المستخدم لبرنامجنا الألي.mp4' },
                { title: 'التكرار While Loop', url: '../Courses/CS/python/19.دورة لغة بايثون [15] - اضافة خاصية التكرار  While Loop الى برنامجنا الألي لصناعة القهوة.mp4' },
                { title: 'حل سؤال امتحان', url: '../Courses/CS/python/20.حل سؤال امتحان مقادير الحلوة بلغة بايثون.mp4' }
            ]
        },
        {
            id: 'cs-linux',
            title: 'نظام لينكس (Linux)',
            icon: 'fab fa-linux',
            description: 'أساسيات نظام التشغيل لينكس',
            videos: [
                { title: 'ما هي أفضل توزيعة لينكس؟', url: '../Courses/CS/نظام لينكس/ما هي أفضل توزيعة لينكس للأختراق هل كالي أو باروت أو باك بوكس وماذا أختار منهم؟ - YouTube.mkv' }
            ]
        }
    ],
    'it': [
        {
            id: 'it-cpp',
            title: 'C++ Programming',
            icon: 'fas fa-code',
            description: 'تعلم لغة C++ من الأساسيات',
            videos: [
                 { title: 'تنفيذ البرنامج على ويندوز', url: '../Courses/IT/C++/3- Run C_C   code on visual studio on windows __ تنفيذ البرنامج على الوندوز(360P).mp4' },
                 { title: 'التعامل مع الأخطاء (Exceptions)', url: '../Courses/IT/C++/C   noexcept _ كيف تقتنص الاخطاء بلغة سي بلاس بشكل صحيح(360P).mp4' },
                 { title: 'تعلم البرمجة في ساعتين', url: '../Courses/IT/C++/تعلم البرمجة بلغة   C السي بلس بلس في ساعتين مع التطبيق العملي -  C   Programming(360P)_1.mp4' }
            ]
        },
        {
            id: 'it-problem-solving',
            title: 'Problem Solving',
            icon: 'fas fa-brain',
            description: 'تطوير مهارات حل المشكلات البرمجية',
            videos: [
                { title: 'Introduction', url: '../Courses/IT/problem solving/How to code __ _ introduction(360P).mp4' },
                { title: 'Sites for Problem Solving', url: '../Courses/IT/problem solving/1  - Problem Solving Sites مواقع حل مسائل البرمجة(360P).mp4' },
                { title: 'Even or Odd', url: '../Courses/IT/problem solving/How to code_ _ program to check if number even or odd(360P).mp4' },
                { title: 'Largest Digit', url: '../Courses/IT/problem solving/How to code_ _ largest digit(360P).mp4' },
                { title: 'Convert Numbers to Words', url: '../Courses/IT/problem solving/How to code_ _ Convert numbers to words(360P).mp4' },
                { title: 'Factorial & Summation', url: '../Courses/IT/problem solving/How to code _ _ factorial numbers _ factors of number and summation of n natural numbers(360P).mp4' },
                { title: 'Pattern 1', url: '../Courses/IT/problem solving/How to code _ _ Pattern 1(360P).mp4' },
                { title: 'Pattern 2', url: '../Courses/IT/problem solving/How to code _ _ Pattern 2(360P).mp4' },
                { title: 'Palindrome Number', url: '../Courses/IT/problem solving/How to code _ _ palindrome number(360P).mp4' },
                { title: 'Armstrong Number', url: '../Courses/IT/problem solving/How to code _ _ Armstrong Number and Curious Number(360P).mp4' },
                { title: 'Perfect Numbers', url: '../Courses/IT/problem solving/How to code_ _ perfect numbers(360P).mp4' },
                { title: 'Pythagorean Triple', url: '../Courses/IT/problem solving/How to code _ _ Pythagorean triple(360P).mp4' },
                { title: 'GCD and LCM', url: '../Courses/IT/problem solving/How to code _ _ GCD and LCM(360P).mp4' },
                { title: 'Abundant & Cousins', url: '../Courses/IT/problem solving/How to code _ _ Abundant Number _ sexy prime pairs and cousin number(360P).mp4' },
                { title: 'Correction MCQ Exam', url: '../Courses/IT/problem solving/How to code _ _ Correction MCQ Exam with c(360P).mp4' },
                { title: 'End of Course', url: '../Courses/IT/problem solving/How to code _ _ End of course(360P).mp4' }
            ]
        }
    ],
    'graphics': [
        {
            id: 'gfx-photoshop',
            title: 'Adobe Photoshop',
            icon: 'fas fa-image',
            description: 'دورة فوتوشوب للمبتدئين',
            videos: [
                { title: 'الدرس الأول', url: '../Courses/Graphics/Photoshop/- الدرس الأول -  دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الثاني', url: '../Courses/Graphics/Photoshop/- الدرس الثاني - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الثالث', url: '../Courses/Graphics/Photoshop/- الدرس الثالث - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الرابع', url: '../Courses/Graphics/Photoshop/- الدرس الرابع - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الخامس', url: '../Courses/Graphics/Photoshop/- الدرس الخامس - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس السادس', url: '../Courses/Graphics/Photoshop/- الدرس السادس - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس السابع', url: '../Courses/Graphics/Photoshop/- الدرس السابع - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الثامن', url: '../Courses/Graphics/Photoshop/- الدرس الثامن - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس التاسع', url: '../Courses/Graphics/Photoshop/- الدرس التاسع - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس العاشر', url: '../Courses/Graphics/Photoshop/- الدرس العاشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الحادي عشر', url: '../Courses/Graphics/Photoshop/- الدرس الحادي عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الثاني عشر', url: '../Courses/Graphics/Photoshop/- الدرس الثاني عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الثالث عشر', url: '../Courses/Graphics/Photoshop/- الدرس الثالث عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الرابع عشر', url: '../Courses/Graphics/Photoshop/- الدرس الرابع عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الخامس عشر', url: '../Courses/Graphics/Photoshop/- الدرس الخامس عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس السادس عشر', url: '../Courses/Graphics/Photoshop/- الدرس السادس عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس السابع عشر', url: '../Courses/Graphics/Photoshop/- الدرس السابع عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس الثامن عشر', url: '../Courses/Graphics/Photoshop/- الدرس الثامن عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس التاسع عشر', url: '../Courses/Graphics/Photoshop/- الدرس التاسع عشر - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'الدرس العشرين', url: '../Courses/Graphics/Photoshop/- الدرس العشرين - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'التطبيق الأول', url: '../Courses/Graphics/Photoshop/- التطبيق الأول - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'التطبيق الثاني', url: '../Courses/Graphics/Photoshop/- التطبيق الثاني - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' },
                { title: 'التطبيق الثالث', url: '../Courses/Graphics/Photoshop/- التطبيق الثالث - دورة تعلم فوتوشوب للمبتدئين Adobe Photoshop 2021(360P).mp4' }
            ]
        },
        {
            id: 'gfx-illustrator',
            title: 'Adobe Illustrator',
            icon: 'fas fa-pen-nib',
            description: 'دورة اليستريتور للمبتدئين',
            videos: [
                { title: 'المحاضرة الأولى', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Adobe Illustrator‎ __ المحاضرة الأولى(360P).mp4' },
                { title: 'المحاضرة الثانية', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Adobe Illustrator‎ __ المحاضرة الثانية(360P).mp4' },
                { title: 'المحاضرة الثالثة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Adobe Illustrator‎ __ المحاضرة الثالثة(360P).mp4' },
                { title: 'المحاضرة الرابعة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Adobe Illustrator‎ __ المحاضرة الرابعة(360P).mp4' },
                { title: 'المحاضرة الخامسة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Adobe Illustrator‎ __ المحاضرة الخامسة(360P).mp4' },
                { title: '3D Panel - المحاضرة السادسة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __3D Panel ‎ __ المحاضرة السادسة(360P).mp4' },
                { title: '3D Panel - المحاضرة السابعة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ 3D Panel in Illustrator‎ __ المحاضرة السابعة(360P).mp4' },
                { title: '3D Effects - المحاضرة الثامنة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ 3D Effects‎ __ المحاضرة الثامنة(360P).mp4' },
                { title: 'Pen Tool - المحاضرة التاسعة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Pen Tool‎ __ المحاضرة التاسعة(360P).mp4' },
                { title: 'Gradient & Color - المحاضرة العاشرة', url: '../Courses/Graphics/ادوبي اليستروتر/تعلم أدوبي أليستريتور للمبتدئين __ Gradient _ Color __ المحاضرة العاشرة(360P).mp4' }
            ]
        }
    ],
    'marketing': []
};

// Function to toggle the courses panel
function toggleCourses(specialty) {
    const listId = 'courses-list';
    const listElement = document.getElementById(listId);
    
    if (listElement.classList.contains('hidden')) {
        renderCourses(specialty);
        listElement.classList.remove('hidden');
    } else {
        listElement.classList.add('hidden');
        // Clear content when closing to reset state
        document.getElementById('courses-grid-container').innerHTML = '';
        document.getElementById('course-video-player').classList.add('hidden');
    }
}

// Function to render the grid of course cards
function renderCourses(specialty) {
    const container = document.getElementById('courses-grid-container');
    const courses = coursesData[specialty];
    const emptyMsg = '<div class="col-12 text-center text-white"><p>لا توجد كورسات متاحة حالياً.</p></div>';

    if (!courses || courses.length === 0) {
        container.innerHTML = emptyMsg;
        return;
    }

    let html = '';
    courses.forEach(course => {
        html += `
            <div class="book-entry" style="cursor: pointer;" onclick="openCourse('${specialty}', '${course.id}')">
                <div class="book-card">
                    <i class="${course.icon} fa-2x" style="margin-left: 10px;"></i>
                    <div style="flex-grow: 1;">
                        <h4 style="margin: 0; font-size: 1.1rem;">${course.title}</h4>
                        <small style="opacity: 0.7;">${course.description}</small>
                    </div>
                </div>
                <div class="book-download">
                    <i class="fas fa-play"></i>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Function to open a specific course and show its video list
function openCourse(specialty, courseId) {
    const course = coursesData[specialty].find(c => c.id === courseId);
    if (!course) return;

    // Hide grid, show player
    document.getElementById('courses-grid-container').classList.add('hidden');
    const playerContainer = document.getElementById('course-video-player');
    playerContainer.classList.remove('hidden');

    // Build Playlist HTML
    let playlistHtml = '';
    course.videos.forEach((video, index) => {
        playlistHtml += `
            <div class="video-item" onclick="playVideo('${video.url}', '${video.title}')">
                <i class="fas fa-play-circle"></i>
                <span>${video.title}</span>
            </div>
        `;
    });

    // Render Player Interface
    playerContainer.innerHTML = `
        <div class="player-header">
            <button class="btn-sm btn-light" onclick="backToCourses('${specialty}')"><i class="fas fa-arrow-right"></i> عودة للكورسات</button>
            <h3>${course.title}</h3>
        </div>
        <div class="video-wrapper" style="margin-top: 20px;">
            <video id="main-video-player" controls style="width: 100%; border-radius: 10px; background: #000;">
                <source src="" type="video/mp4">
                متصفحك لا يدعم تشغيل الفيديو.
            </video>
            <h4 id="current-video-title" style="margin-top: 10px; color: var(--accent-color);"></h4>
        </div>
        <div class="playlist-container" style="margin-top: 20px; max-height: 300px; overflow-y: auto; background: rgba(255,255,255,0.05); border-radius: 10px; padding: 10px;">
            ${playlistHtml}
        </div>
    `;

    // Auto-play first video
    if (course.videos.length > 0) {
        playVideo(course.videos[0].url, course.videos[0].title);
    }
}

function playVideo(url, title) {
    const videoElement = document.getElementById('main-video-player');
    const titleElement = document.getElementById('current-video-title');
    
    videoElement.src = url;
    titleElement.textContent = title;
    videoElement.play();
}

function backToCourses(specialty) {
    document.getElementById('course-video-player').classList.add('hidden');
    document.getElementById('course-video-player').innerHTML = ''; // Stop video
    document.getElementById('courses-grid-container').classList.remove('hidden');
}

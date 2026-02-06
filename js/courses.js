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
        },
        {
            id: 'cs-command-line',
            title: 'Command Line',
            icon: 'fas fa-terminal',
            description: 'احتراف سطر الأوامر',
            videos: [
                { title: 'مقدمة: Shell vs Terminal', url: '../Courses/CS/command line/تعلم Command Line درس 01_ - مقدمة والفرق بين Shell و Terminal و CMD(360P).mp4' },
                { title: 'إختيار البرنامج', url: '../Courses/CS/command line/تعلم Command Line درس 02_ - إختيار البرنامج لكتابة الأوامر وتجربة بعض الأوامر(360P).mp4' },
                { title: 'المجلدات والملفات 1', url: '../Courses/CS/command line/تعلم Command Line درس 03_ - التعامل مع المجلدات والملفات Directories _ Files الجزء الأول(360P).mp4' },
                { title: 'المجلدات والملفات 2', url: '../Courses/CS/command line/تعلم Command Line درس 04_ - التعامل مع المجلدات والملفات Directories _ Files الجزء الثاني(360P).mp4' },
                { title: 'أوامر Echo و Cat', url: '../Courses/CS/command line/تعلم Command Line درس 05_ - تعلم أمر Echo و Cat(360P).mp4' },
                { title: 'أمر Grep', url: '../Courses/CS/command line/تعلم Command Line درس 06_ - تعلم أمر Grep مع أمثلة عملية(360P).mp4' },
                { title: 'أسرار Command Line 1', url: '../Courses/CS/command line/تعلم Command Line درس 07_ - أسرار ال Command Line الجزء الأول(360P).mp4' },
                { title: 'أسرار Command Line 2', url: '../Courses/CS/command line/تعلم Command Line درس 08_ - أسرار ال Command Line الجزء الثاني ونهاية الكورس(360P).mp4' }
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
        },
        {
            id: 'it-python',
            title: 'Python Programming',
            icon: 'fab fa-python',
            description: 'تعلم بايثون من الصفر',
            videos: [
                { title: 'المقدمة والبرامج المطلوبة', url: '../Courses/IT/python/01.دورة لغة بايثون 1 -  تعلم البرمجة بطريقة سهلة والبرامج المطلوبة.mp4' },
                { title: 'المتغيرات والأرقام', url: '../Courses/IT/python/02.دورة لغة بايثون 2 - تعلم البرمجة بطريقة سهلة [المتغيرات والأرقام].mp4' },
                { title: 'دالة المقارنة IF و Input', url: '../Courses/IT/python/03.دورة لغة بايثون 3 - تعلم البرمجة بطريقة سهلة دالة المقارنة I F و دالة الاخال input.mp4' },
                { title: 'التكرار For والسلاسل النصية', url: '../Courses/IT/python/04.دورة لغة بايثون 4 - تعلم البرمجة بطريقة سهلة  دالة التكرار For والسلاسل النصية.mp4' },
                { title: 'القواميس (Dictionaries)', url: '../Courses/IT/python/07.دورة لغة بايثون 7 - تعلم البرمجة بطريقة سهلة  القواميس [Dictionary].mp4' },
                { title: 'الوحدات (Modules)', url: '../Courses/IT/python/08.دورة لغة بايثون 8 -تعلم البرمجة بطريقة سهلة  الوحدات Modules.mp4' },
                { title: 'مشروع إنشاء باسووردات', url: '../Courses/IT/python/09.دورة لغة بايثون 9 - طريقة فتح ملف لأنشاء باسووردات والتخمين عليها.mp4' },
                { title: 'مشروع تاريخ الميلاد (Datetime)', url: '../Courses/IT/python/10.دورة لغة بايثون 10 - تصميم سكريبت  تاريخ الميلاد والتوقيت باستعمال ملف [Datetime].mp4' },
                { title: 'لعبة أين الشبح', url: '../Courses/IT/python/12.تصميم لعبة بسيطة (اين الشبح)  بلغة بايثون للمبتدئيين -- تطبيق ما تعلمناه ---.mp4' },
                { title: 'مشروع اختبار الاختراق', url: '../Courses/IT/python/14.تصميم سكريبت لاختبار اختراق اي بريد الكتروني للمبتدئيين و هو تطبيق لما درسناه بلغة بايثون.mp4' },
                { title: 'مراجعة شاملة', url: '../Courses/IT/python/15.دورة لغة بايثون [11] - مراجعة لما درسناه الى حدود الساعة في لغة بايثون.mp4' },
                { title: 'الدوال (Functions)', url: '../Courses/IT/python/16.دورة لغة بايثون [12] - شرح الدوال أو Functions بشكل مبسط جدا.mp4' },
                { title: 'تتمة الدوال', url: '../Courses/IT/python/17.دورة لغة بايثون [13] -  تتمة الدوال وكيف تستعملها لبناء برنامج متناسق.mp4' },
                { title: 'مشروع: التعرف على المستخدم', url: '../Courses/IT/python/18.دورة لغة بايثون [14] - اضافة خاصية التعرف على المستخدم لبرنامجنا الألي.mp4' },
                { title: 'التكرار While Loop', url: '../Courses/IT/python/19.دورة لغة بايثون [15] - اضافة خاصية التكرار  While Loop الى برنامجنا الألي لصناعة القهوة.mp4' },
                { title: 'حل سؤال امتحان', url: '../Courses/IT/python/20.حل سؤال امتحان مقادير الحلوة بلغة بايثون.mp4' }
            ]
        },
        {
            id: 'it-html',
            title: 'HTML 2021',
            icon: 'fab fa-html5',
            description: 'تعلم HTML الحديثة (2021)',
            videos: [
                { title: 'مقدمة', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 01_ - مقدمة وماذا تحتاج لتتعلم(360P).mp4' },
                { title: 'عناصر اللغة والمتصفح', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 02_ - عناصر اللغة والمتصفح(360P).mp4' },
                { title: 'مشروعك الأول', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 03_ - إنشاء مشروعك الأول وصفحتك الأولى(360P).mp4' },
                { title: 'Head & Meta', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 04_ - عنصر ال Head والعناصر الداخلية(360P).mp4' },
                { title: 'التعليقات', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 05_ - التعليقات وأمثلة على إستخدامها(360P).mp4' },
                { title: 'Doctype', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 06_ - تعرف على نوع الصفحة Doctype وال Modes بأنواعها(360P).mp4' },
                { title: 'العناوين (Headings)', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 07_ - عناصر العناوين Headings وأمثلة على الإستخدام(360P).mp4' },
                { title: 'بنية الكود', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 08_ - بنية ال Code وبعض التجارب المهمة(360P).mp4' },
                { title: 'الفقرات (Paragraphs)', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 09_ - عنصر الفقرة النصية Paragraph(360P).mp4' },
                { title: 'Attributes', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 10_ - سمات العناصر Attributes(360P).mp4' },
                { title: 'تنسيق النص', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 11_ - تنسيق العناصر Formatting Elements(360P).mp4' },
                { title: 'الروابط (Links)', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 12_ - الرابط Link عنصر ال Anchor(360P).mp4' },
                { title: 'الصور (Images)', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 13_ - الصور وكيفية التعامل مع المسارات(360P).mp4' },
                { title: 'القوائم (Lists)', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 14_ - القوائم بأنواعها UL_ OL_ DL(360P).mp4' },
                { title: 'الجداول (Tables)', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 15_ - الجدول Table(360P).mp4' },
                { title: 'Span & HR', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 16_ - عناصر ال Span والخط الافقى HR(360P).mp4' },
                { title: 'Div & Classes', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 17_ - عنصر ال Div وكيفية إستخدامه(360P).mp4' },
                { title: 'Entities', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 18_ - الكيانات HTML Entities(360P).mp4' },
                { title: 'Semantics', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 19_ - العناصر المنطقية Semantics(360P).mp4' },
                { title: 'Div Layout', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 20_ - إنشاء تصميم بواسطة ال Div مع ال Classes(360P).mp4' },
                { title: 'Semantics Layout', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 21_ - عمل تصميم بواسطة العناصر المنطقية Semantics(360P).mp4' },
                { title: 'Audio', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 22_ - الصوت Audio(360P).mp4' },
                { title: 'Video', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 23_ - الفيديو Video(360P).mp4' },
                { title: 'Forms Part 1', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 24_ - الجزء الأول من النموذج - حقول الإدخال وال Label(360P).mp4' },
                { title: 'Forms Part 2', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 25_ - الجزء الثاني من النموذج - السمات Required_ Placeholder_ Value(360P).mp4' },
                { title: 'Forms Part 3', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 26_ - الجزء الثالث من النموذج - السمات Action_ Name_ Method(360P).mp4' },
                { title: 'Forms Part 4', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 27_ - الجزء الرابع من النموذج - حقول الإدخال Hidden_ Reset_ Color_ Number(360P).mp4' },
                { title: 'Forms Part 5', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 28_ - الجزء الخامس من النموذج - السمات ReadOnly_ Disabled_ Autofocus(360P).mp4' },
                { title: 'Forms Part 6', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 29_ - الجزء السادس من النموذج - حقول الإدخال Radio_ Checkbox(360P).mp4' },
                { title: 'Forms Part 7', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 30_ - الجزء السابع من النموذج - حقول الإدخال Select_ Textarea(360P).mp4' },
                { title: 'Forms Part 8', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 31_ - الجزء الثامن من النموذج - حقول الإدخال File_ Search_ URL_ Time(360P).mp4' },
                { title: 'Forms Part 9', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 32_ - الجزء التاسع من النموذج - السمات NoValidate_ Target وعنصر DataList(360P).mp4' },
                { title: 'Misc Elements', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 33_ - عناصر Q_ BlockQuote_ Wbr_ Bdi_ Button(360P).mp4' },
                { title: 'IFrame & Pre', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 34_ - عناصر iFrame_ Pre_ Code(360P).mp4' },
                { title: 'Accessibility', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 35_ - مقدمة عن ال Accessibility(360P).mp4' },
                { title: 'ARIA', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 36_ - ألتعرف على ARIA وقاريء الشاشة(360P).mp4' },
                { title: 'Conclusion', url: '../Courses/IT/HTMLandCSS/HTML 2021/تعلم HTML في 2021 - درس 37_ - النهاية وماذا تحتاج لتكمل معلوماتك(360P).mp4' }
            ]
        },
        {
            id: 'it-css',
            title: 'CSS 2021',
            icon: 'fab fa-css3-alt',
            description: 'تعلم CSS الحديثة (2021)',
            videos: [
                { title: 'Introduction', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _01 - Introduction And What I Need To Learn(360P).mp4' },
                { title: 'First Project & Syntax', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _02 - Your First Project And Syntax(360P).mp4' },
                { title: 'Element Styling', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _03 - Element Styling(360P).mp4' },
                { title: 'Name Conventions', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _04 - Name Conventions And Rules(360P).mp4' },
                { title: 'Background Color', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _05 - Background - Color_ Image_ Repeat(360P).mp4' },
                { title: 'Background Attachment', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _06 - Background - Attachment_ Position_ Size(360P).mp4' },
                { title: 'Padding', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _07 - Padding(360P).mp4' },
                { title: 'Margin', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _08 - Margin(360P).mp4' },
                { title: 'Border', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _09 - Border(360P).mp4' },
                { title: 'Outline', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _10 - Outline(360P).mp4' },
                { title: 'Display', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _11 - Display - Block_ Inline Block_ Inline(360P).mp4' },
                { title: 'Visibility', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _12 - Element Visibility And Use Cases(360P).mp4' },
                { title: 'Grouping Selectors', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _13 - Grouping Multiple Selectors(360P).mp4' },
                { title: 'Nesting', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _14 - Nesting(360P).mp4' },
                { title: 'Dimensions', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _15 - Dimensions - Width And Height(360P).mp4' },
                { title: 'Overflow', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _16 - Overflow - Overflow-X And Overflow-Y(360P).mp4' },
                { title: 'Text Color & Shadow', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _17 - Text - Color And Shadow(360P).mp4' },
                { title: 'Text Alignment', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _18 - Text - Alignment(360P).mp4' },
                { title: 'Text Decoration', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _19 - Text - Decoration And Transform(360P).mp4' },
                { title: 'Text Spacing', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _20 - Text - Spacing(360P).mp4' },
                { title: 'Text Overflow', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _21 - Text - Overflow And Use Cases(360P).mp4' },
                { title: 'Inheritance', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _22 - Inheritance(360P).mp4' },
                { title: 'Font Family', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _23 - Typography - Font Family(360P).mp4' },
                { title: 'Font Size', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _24 - Typography - Font Size And CSS Units(360P).mp4' },
                { title: 'Font Style', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _25 - Typography - Font Style And Variant And Weight(360P).mp4' },
                { title: 'Mouse Cursor', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _26 - Mouse Cursor(360P).mp4' },
                { title: 'Float & Clear', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _27 - Float And Clear(360P).mp4' },
                { title: 'Calculation', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _28 - Mastering The CSS Calculation(360P).mp4' },
                { title: 'Opacity', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _29 - Opacity(360P).mp4' },
                { title: 'Position', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _30 - Position(360P).mp4' },
                { title: 'Z-Index', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _31 - Z-Index(360P).mp4' },
                { title: 'List Styling', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _32 - Lists Styling(360P).mp4' },
                { title: 'Table Styling', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _33 - Table Styling(360P).mp4' },
                { title: 'Pseudo Classes', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _34 - Pseudo Classes(360P).mp4' },
                { title: 'Pseudo Elements 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _35 - Pseudo Elements - First Letter_ First Line_ Selection(360P).mp4' },
                { title: 'Pseudo Elements 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _36 - Pseudo Elements - Before_ After_ Content(360P).mp4' },
                { title: 'Pseudo Elements 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _37 - Pseudo Elements - Content And Trainings(360P).mp4' },
                { title: 'Vendor Prefixes', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _38 - Vendor Prefixes(360P).mp4' },
                { title: 'Border Radius', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _39 - Border Radius(360P).mp4' },
                { title: 'Box Shadow', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _40 - Box Shadow And Examples(360P).mp4' },
                { title: 'Box Model', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _41 - The Box Model And Box Sizing(360P).mp4' },
                { title: 'Transition', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _42 - Transition(360P).mp4' },
                { title: 'Important', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _43 - _Important Declaration And Use Cases(360P).mp4' },
                { title: 'Margin Collapse', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _44 - The Margin Collapse(360P).mp4' },
                { title: 'CSS Variables', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _45 - CSS Variables And Trainings(360P).mp4' },
                { title: 'Flexbox Parent 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _46 - Flex Box Parent - Direction_ Wrap_ Flow(360P).mp4' },
                { title: 'Flexbox Parent 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _47 - Flex Box Parent - Justify Content(360P).mp4' },
                { title: 'Flexbox Parent 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _48 - Flex Box Parent - Align Items(360P).mp4' },
                { title: 'Flexbox Parent 4', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _49 - Flex Box Parent - Align Content(360P).mp4' },
                { title: 'Flexbox Child 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _50 - Flex Box Child - Grow_ Shrink_ Order(360P).mp4' },
                { title: 'Flexbox Child 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _51 - Flex Box Child - Flex Basis_ Flex Shorthand(360P).mp4' },
                { title: 'Flexbox Child 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _52 - Flex Box Child - Align Self_ Games_ Task(360P).mp4' },
                { title: 'Flex Froggy', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _53 - Finish Flex Froggy Game(360P).mp4' },
                { title: 'Filters', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _54 - Filters(360P).mp4' },
                { title: 'Gradients', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _55 - Gradients(360P).mp4' },
                { title: 'Pointer Events', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _56 - Pointer Events And Caret Color(360P).mp4' },
                { title: 'Grid Parent 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _57 - Grid - Parent - Template Columns(360P).mp4' },
                { title: 'Grid Parent 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _58 - Grid - Parent - Template Rows And Gap(360P).mp4' },
                { title: 'Grid Parent 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _59 - Grid - Parent - Justify Content And Align Content(360P).mp4' },
                { title: 'Grid Layout', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _60 - Grid - Parent - Complete Layout With Template Areas(360P).mp4' },
                { title: 'Grid Child 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _61 - Grid - Child - Grid Column And Grid Row(360P).mp4' },
                { title: 'Grid Child 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _62 - Grid - Child - Grid Area And Trainings(360P).mp4' },
                { title: 'Grid Auto', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _63 - Grid - Min_ Max And Auto Fill(360P).mp4' },
                { title: 'Grid Garden', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _64 - Finish The Grid Garden Game(360P).mp4' },
                { title: '2D Scale', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _65 - 2D Transform - Scale(360P).mp4' },
                { title: '2D Rotate', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _66 - 2D Transform - Rotate(360P).mp4' },
                { title: '2D Translate', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _67 - 2D Transform - Translate(360P).mp4' },
                { title: '2D Skew', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _68 - 2D Transform - Skew(360P).mp4' },
                { title: 'Matrix', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _69 - 2D Transform - Matrix(360P).mp4' },
                { title: 'Transform Origin', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _70 - Transform - Origin(360P).mp4' },
                { title: '3D Rotate', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _71 - 3D Transform - Rotate(360P).mp4' },
                { title: '3D Translate', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _72 - 3D Transform - Translate_ Perspective_ Perspective Origin(360P).mp4' },
                { title: 'Backface Visibility', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _73 - 3D Transform - Backface Visibility And Flip Product(360P).mp4' },
                { title: 'Animation 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _74 - Animation - KeyFrames_ Name_ Duration(360P).mp4' },
                { title: 'Animation 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _75 - Animation - Iteration Count_ Timing Function_ Spinner Loading(360P).mp4' },
                { title: 'Animation 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _76 - Animation - Direction_ Fill Mode_ Play State_ Delay(360P).mp4' },
                { title: 'Loading Animation', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _77 - Up And Down Loading Animation Training(360P).mp4' },
                 { title: 'Selectors Ref 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _78 - CSS Selectors Reference Part 1(360P).mp4' },
                { title: 'Selectors Ref 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _79 - CSS Selectors Reference Part 2(360P).mp4' },
                { title: 'Selectors Ref 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _80 - CSS Selectors Reference Part 3(360P).mp4' },
                { title: 'Selectors Ref 4', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _81 - CSS Selectors Reference Part 4(360P).mp4' },
                { title: 'Selectors Ref 5', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _82 - CSS Selectors Reference Part 5(360P).mp4' },
                { title: 'Media Queries 1', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _83 - Media Queries And Responsive Designs Intro(360P).mp4' },
                { title: 'Media Queries 2', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _84 - Media Queries And Responsive Designs Standards(360P).mp4' },
                { title: 'Media Queries 3', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _85 - Media Queries And Responsive Designs Practice(360P).mp4' },
                { title: 'Create Framework', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _86 - Create Your Framework(360P).mp4' },
                { title: 'Global Values', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _87 - CSS Global Values(360P).mp4' },
                { title: 'Conclusion', url: '../Courses/IT/HTMLandCSS/Css 2021/Learn CSS In Arabic 2021 - _88 - The End And How To Master HTML And CSS(360P).mp4' }
            ]
        },
        {
            id: 'it-javascript',
            title: 'JavaScript 2021',
            icon: 'fab fa-js',
            description: 'تعلم JavaScript من الصفر حتى الاحتراف',
            videos: [
                { title: 'Introduction', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _001 - Introduction And What Is JavaScript(360P).mp4' },
                { title: 'Setting Up Environment', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _002 - How To Set Up The Environment(360P).mp4' },
                { title: 'Comments', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _003 - Comments(360P).mp4' },
                { title: 'Variables Introduction', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _004 - Output To Screen(360P).mp4' },
                { title: 'Variables', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _005 - Variables And Introduction(360P).mp4' },
                { title: 'Identifiers', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _006 - Variables And Identifiers(360P).mp4' },
                { title: 'Data Types Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _007 - Data Types And Typeof Operator(360P).mp4' },
                { title: 'String Syntax', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _008 - Concatenation(360P).mp4' },
                { title: 'Template Literals', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _009 - Template Literals(360P).mp4' },
                { title: 'Arithmetic Operators', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _011 - Arithmetic Operators(360P).mp4' },
                { title: 'Type Coercion', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _012 - Type Coercion(360P).mp4' },
                { title: 'Assignment Operators', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _013 - Assignment Operators(360P).mp4' },
                { title: 'Number Methods', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _015 - Number Methods(360P).mp4' },
                { title: 'String Methods 1', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _016 - String Methods Part 1(360P).mp4' },
                { title: 'String Methods 2', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _017 - String Methods Part 2(360P).mp4' },
                { title: 'Comparison Operators', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _018 - Comparison Operators(360P).mp4' },
                { title: 'Logical Operators', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _019 - Logical Operators(360P).mp4' },
                { title: 'If Condition', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _020 - If Conditions(360P).mp4' },
                { title: 'Switch Statement', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _022 - Switch Statement(360P).mp4' },
                { title: 'Arrays Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _023 - Arrays(360P).mp4' },
                { title: 'Array Methods 1', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _024 - Array Methods(360P).mp4' },
                { title: 'Array Methods 2', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _026 - Array Methods - Sort_ Reverse(360P).mp4' },
                { title: 'Array Slicing', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _027 - Array Methods - Slice_ Splice(360P).mp4' },
                { title: 'Array Joining', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _028 - Array Methods - Concat_ Join(360P).mp4' },
                { title: 'Loop Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _029 - Loop - For(360P).mp4' },
                { title: 'Looping Arrays', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _030 - Looping On Arrays(360P).mp4' },
                { title: 'Nested Loops', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _031 - Nested Loops(360P).mp4' },
                { title: 'Break & Continue', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _032 - Loop Control - Break_ Continue_ Label(360P).mp4' },
                { title: 'While Loop', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _033 - Loop - While(360P).mp4' },
                { title: 'Functions Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _036 - Function Intro And Basic Usage(360P).mp4' },
                { title: 'Function Parameters', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _037 - Function Parameters And Default Values(360P).mp4' },
                { title: 'Return Statement', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _038 - Function Return Statement(360P).mp4' },
                { title: 'Rest Parameter', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _039 - Function Rest Parameter(360P).mp4' },
                { title: 'Arrow Functions', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _044 - Arrow Function(360P).mp4' },
                { title: 'Scope', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _045 - Scope - Global And Local(360P).mp4' },
                { title: 'Objects Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _049 - Object Introduction(360P).mp4' },
                { title: 'This Keyword', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _052 - This Keyword(360P).mp4' },
                { title: 'Create Object', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _053 - Create Object With Create Method(360P).mp4' },
                { title: 'DOM Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _057 - What Is DOM And Select Elements(360P).mp4' },
                { title: 'DOM Elements', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _058 - Check Attributes And Custom Attributes(360P).mp4' },
                { title: 'Create Elements', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _060 - Create And Append Elements(360P).mp4' },
                { title: 'DOM Events', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _063 - Validating Form And Prevent Default(360P).mp4' },
                { title: 'Class List', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _066 - ClassList Object and Methods(360P).mp4' },
                { title: 'CSS Styling', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _067 - CSS Styling And Stylesheets(360P).mp4' },
                { title: 'DOM Traversal', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _068 - DOM Traversing(360P).mp4' },
                { title: 'BOM Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _079 - What Is BOM(360P).mp4' },
                { title: 'Local Storage', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _086 - Local Storage(360P).mp4' },
                { title: 'Session Storage', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _090 - Session Storage(360P).mp4' },
                { title: 'Destructuring Arrays', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _091 - Destructuring Arrays(360P).mp4' },
                { title: 'Destructuring Objects', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _094 - Destructuring Object(360P).mp4' },
                { title: 'Set Data Type', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _098 - Set Data TypeAnd Methods(360P).mp4' },
                { title: 'Map Data Type', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _100 - Map Data Typevs Object(360P).mp4' },
                { title: 'Array From', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _104 - Array.from Method(360P).mp4' },
                { title: 'Array Copy Within', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _105 - Array.copyWithin Method(360P).mp4' },
                { title: 'Array Some', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _106 - Array.some Method(360P).mp4' },
                { title: 'Array Every', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _107 - Array.every Method(360P).mp4' },
                { title: 'Regular Expressions 1', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _111 - Regular Expression - Intro(360P).mp4' },
                { title: 'Regular Expressions 2', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _112 - Regular Expression - Modifiers(360P).mp4' },
                { title: 'Regular Expressions 3', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _113 - Regular Expression - Ranges Part 1(360P).mp4' },
                { title: 'OOP Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _119 - Constructor Function Introduction(360P).mp4' },
                { title: 'Prototypes', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _123 - Prototype(360P).mp4' },
                { title: 'Class Syntax', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _124 - Class Syntax And Tree(360P).mp4' },
                { title: 'Getters & Setters', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _126 - Class Properties And Methods(360P).mp4' },
                { title: 'Date & Time', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _134 - Date And Time Introduction(360P).mp4' },
                { title: 'Generators', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _138 - Generators Function(360P).mp4' },
                { title: 'Modules', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _140 - Modules - Import And Export(360P).mp4' },
                { title: 'JSON', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _145 - What Is JSON(360P).mp4' },
                { title: 'API Intro', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _147 - What Is API(360P).mp4' },
                { title: 'Event Loop', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _150 - Call Stack And Web API(360P).mp4' },
                { title: 'Promises', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _153 - Promise - Intro And Syntax(360P).mp4' },
                { title: 'Fetch API', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _156 - Fetch API(360P).mp4' },
                { title: 'Async Await', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _157 - Async And Await(360P).mp4' },
                { title: 'Try Catch', url: '../Courses/IT/Java script 2021/Learn Javascript In Arabic 2021 - _158 - Try_ Catch_ Finally With Fetch(360P).mp4' }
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
        },
        {
            id: 'it-php',
            title: 'PHP Course',
            icon: 'fab fa-php',
            description: 'تعلم PHP من الأساسيات',
            videos: [
                { title: 'Introduction', url: '../Courses/IT/Php/Learn PHP In Arabic - _01 - Introduction And What You Need(360P).mp4' },
                { title: 'Tags & Output', url: '../Courses/IT/Php/Learn PHP In Arabic - _02 - TagsAnd Instructions Separator(360P).mp4' },
                { title: 'Comments', url: '../Courses/IT/Php/Learn PHP In Arabic - _03 - CommentsAnd Best Practices(360P).mp4' },
                { title: 'Data Types', url: '../Courses/IT/Php/Learn PHP In Arabic - _04 - Data Types Overview(360P).mp4' },
                { title: 'Type Juggling', url: '../Courses/IT/Php/Learn PHP In Arabic - _05 - Data Types - Type Juggling And Casting(360P).mp4' },
                { title: 'Boolean & NULL', url: '../Courses/IT/Php/Learn PHP In Arabic - _06 - Data Types - Boolean And Converting To Boolean_ NULL(360P).mp4' },
                { title: 'String', url: '../Courses/IT/Php/Learn PHP In Arabic - _07 - Data Types - String And Escaping(360P).mp4' },
                { title: 'Heredoc & Nowdoc', url: '../Courses/IT/Php/Learn PHP In Arabic - _08 - Data Types - String - Heredoc And Nowdoc(360P).mp4' },
                { title: 'Arrays 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _09 - Data Types - Array - Indexed Array(360P).mp4' },
                { title: 'Arrays 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _10 - Data Types - Array - Associative Array(360P).mp4' },
                { title: 'Arrays 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _11 - Data Types - Array - Multidimensional Array(360P).mp4' },
                { title: 'Variables 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _12 - Variables - IntroductionAnd Naming Rules(360P).mp4' },
                { title: 'Variables 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _13 - Variables - Variable Variable(360P).mp4' },
                { title: 'Variables 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _14 - Variables - Assign By Value And By Reference(360P).mp4' },
                { title: 'Constants', url: '../Courses/IT/Php/Learn PHP In Arabic - _15 - Constants - Predefined And Magic ConstantsAnd Introduction(360P).mp4' },
                { title: 'Operators 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _16 - Operators - Arithmetic Operators(360P).mp4' },
                { title: 'Operators 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _17 - Operators - Assignment Operators(360P).mp4' },
                { title: 'Operators 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _18 - Operators - Comparison Operators(360P).mp4' },
                { title: 'Operators 4', url: '../Courses/IT/Php/Learn PHP In Arabic - _19 - Operators - Logical Operators(360P).mp4' },
                { title: 'Operators 5', url: '../Courses/IT/Php/Learn PHP In Arabic - _20 - Operators - String Operators(360P).mp4' },
                { title: 'Operators 6', url: '../Courses/IT/Php/Learn PHP In Arabic - _21 - Operators - Array Operators(360P).mp4' },
                { title: 'Operators 7', url: '../Courses/IT/Php/Learn PHP In Arabic - _22 - Operators - Error Control Operator(360P).mp4' },
                { title: 'Operators 8', url: '../Courses/IT/Php/Learn PHP In Arabic - _23 - Operators - Operator Precedence(360P).mp4' },
                { title: 'If Condition', url: '../Courses/IT/Php/Learn PHP In Arabic - _24 - If_ Elseif_ Else(360P).mp4' },
                { title: 'If Alternate Syntax', url: '../Courses/IT/Php/Learn PHP In Arabic - _25 - If_ Elseif_ Else - Alternate Syntax(360P).mp4' },
                { title: 'Ternary Operator', url: '../Courses/IT/Php/Learn PHP In Arabic - _26 - If_ Elseif_ Else - Nested If And Advanced Condition And Ternary Operator(360P).mp4' },
                { title: 'Switch', url: '../Courses/IT/Php/Learn PHP In Arabic - _27 - Switch(360P).mp4' },
                { title: 'While Loop', url: '../Courses/IT/Php/Learn PHP In Arabic - _28 - While Loop(360P).mp4' },
                { title: 'Do While', url: '../Courses/IT/Php/Learn PHP In Arabic - _29 - Do While Loop(360P).mp4' },
                { title: 'For Loop', url: '../Courses/IT/Php/Learn PHP In Arabic - _30 - For Loop(360P).mp4' },
                { title: 'Foreach Loop', url: '../Courses/IT/Php/Learn PHP In Arabic - _31 - Foreach Loop(360P).mp4' },
                { title: 'Break & Continue', url: '../Courses/IT/Php/Learn PHP In Arabic - _32 - BreakAnd Continue(360P).mp4' },
                { title: 'Include & Require', url: '../Courses/IT/Php/Learn PHP In Arabic - _33 - Include And Require(360P).mp4' },
                { title: 'Functions 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _34 - Function Introduction(360P).mp4' },
                { title: 'Functions 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _35 - Function Advanced And Return(360P).mp4' },
                { title: 'Variable Scope', url: '../Courses/IT/Php/Learn PHP In Arabic - _36 - Variable Scope(360P).mp4' },
                { title: 'Array Methods 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _39 - Array Methods - Search(360P).mp4' },
                { title: 'Array Methods 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _40 - Array Methods - Add Items(360P).mp4' },
                { title: 'Array Methods 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _41 - Array Methods - Remove Items(360P).mp4' },
                { title: 'Array Methods 4', url: '../Courses/IT/Php/Learn PHP In Arabic - _42 - Array Methods - Sort - Indexed Array(360P).mp4' },
                { title: 'Array Methods 5', url: '../Courses/IT/Php/Learn PHP In Arabic - _43 - Array Methods - Sort - Associative Array(360P).mp4' },
                { title: 'Array Methods 6', url: '../Courses/IT/Php/Learn PHP In Arabic - _44 - Array Methods - ReverseAnd Shuffle(360P).mp4' },
                { title: 'Array Methods 7', url: '../Courses/IT/Php/Learn PHP In Arabic - _45 - Array Methods - Array Fill(360P).mp4' },
                { title: 'Array Methods 8', url: '../Courses/IT/Php/Learn PHP In Arabic - _46 - Array Methods - Sum(360P).mp4' },
                { title: 'Array Methods 9', url: '../Courses/IT/Php/Learn PHP In Arabic - _47 - Array Methods - Rand And Unique(360P).mp4' },
                { title: 'String Functions 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _48 - String Functions - Explode_ Implode_ Str_Split(360P).mp4' },
                { title: 'String Functions 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _49 - String Functions - Str_Replace(360P).mp4' },
                { title: 'String Functions 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _53 - String Functions - StrPos_ StrRPos_ StrIPos_ StrRIPos(360P).mp4' },
                { title: 'File System 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _59 - File System - Disk_Total_Space_ Disk_Free_Space(360P).mp4' },
                { title: 'File System 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _60 - File System - File_Exists_ File_Size(360P).mp4' },
                { title: 'File System 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _61 - File System - Is_Dir_ Is_File_ Mk_Dir_ Rm_Dir(360P).mp4' },
                { title: 'File System 4', url: '../Courses/IT/Php/Learn PHP In Arabic - _65 - File System - Fopen(360P).mp4' },
                { title: 'File System 5', url: '../Courses/IT/Php/Learn PHP In Arabic - _66 - File System - Fwrite(360P).mp4' },
                { title: 'Super Globals 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _72 - Predefined Variables - Globals(360P).mp4' },
                { title: 'Super Globals 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _73 - Predefined Variables - Server(360P).mp4' },
                { title: 'Super Globals 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _74 - Predefined Variables - Get(360P).mp4' },
                { title: 'Super Globals 4', url: '../Courses/IT/Php/Learn PHP In Arabic - _75 - Predefined Variables - Post(360P).mp4' },
                { title: 'Cookies 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _82 - Cookies - Setcookie(360P).mp4' },
                { title: 'Cookies 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _83 - Cookies - Check If Cookie Is Set And Get It(360P).mp4' },
                { title: 'Cookies 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _84 - Cookies - Modify And Delete Cookie(360P).mp4' },
                { title: 'Session 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _86 - Session - Session_StartAnd $_Session(360P).mp4' },
                { title: 'Session 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _87 - Session - Modify And Delete Session(360P).mp4' },
                { title: 'Filter 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _92 - Filter - Filter_List_ Filter_Id_ Filter_Var(360P).mp4' },
                { title: 'Filter 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _93 - Filter - Validate Boolean(360P).mp4' },
                { title: 'Filter 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _94 - Filter - Validate UrlAnd Options(360P).mp4' },
                { title: 'Filter 4', url: '../Courses/IT/Php/Learn PHP In Arabic - _95 - Filter - Validate IPAnd Options(360P).mp4' },
                { title: 'Filter 5', url: '../Courses/IT/Php/Learn PHP In Arabic - _96 - Filter - Sanitize Email(360P).mp4' },
                { title: 'Filter 6', url: '../Courses/IT/Php/Learn PHP In Arabic - _97 - Filter - Sanitize IntAnd Options(360P).mp4' },
                { title: 'Date 1', url: '../Courses/IT/Php/Learn PHP In Arabic - _98 - Date - Date And Time Introduction(360P).mp4' },
                { title: 'Date 2', url: '../Courses/IT/Php/Learn PHP In Arabic - _99 - Date - Date_Default_Timezone_Get_Set(360P).mp4' },
                { title: 'Date 3', url: '../Courses/IT/Php/Learn PHP In Arabic - _100 - Date - Date_Create_ Date_Format(360P).mp4' },
                { title: 'Conclusion', url: '../Courses/IT/Php/Learn PHP In Arabic - _105 - The End(360P).mp4' }
            ]
        },
        {
            id: 'it-data-structures',
            title: 'Data Structures',
            icon: 'fas fa-project-diagram',
            description: 'هياكل البيانات والخوارزميات',
            videos: [
                { title: 'DS Introduction', url: '../Courses/IT/data structure/01. Data Structure - Introduction.mp4' },
                { title: 'Algorithm Complexity 1', url: '../Courses/IT/data structure/02. Data Structure - Algorithm Complexity I.mp4' },
                { title: 'Algorithm Complexity 2', url: '../Courses/IT/data structure/03. Data Structure - Algorithm Complexity II.mp4' },
                { title: 'Array & Struct', url: '../Courses/IT/data structure/04. Data Structure - Array _ Struct.mp4' },
                { title: 'Pointer', url: '../Courses/IT/data structure/05. Data Structure - Pointer.mp4' },
                { title: 'Linked List', url: '../Courses/IT/data structure/06. Data Structure - Linked List.mp4' },
                { title: 'Linked List Example', url: '../Courses/IT/data structure/07. Data Structure - Linked List Example.mp4' },
                { title: 'Doubly Linked List', url: '../Courses/IT/data structure/08. Data Structure - Doubly Linked List.mp4' },
                { title: 'Stack', url: '../Courses/IT/data structure/09. Data Structure - Stack.mp4' },
                { title: 'Stack Array impl', url: '../Courses/IT/data structure/10. Data Structure - Stack (Array Implementation).mp4' },
                { title: 'Stack LinkedList impl', url: '../Courses/IT/data structure/11. Data Structure - Stack (Linked List Implementation).mp4' },
                { title: 'Queue', url: '../Courses/IT/data structure/12. Data Structure - Queue.mp4' },
                { title: 'Queue Array impl', url: '../Courses/IT/data structure/13. Data Structure - Queue (Array Implementation).mp4' },
                { title: 'Queue LinkedList impl', url: '../Courses/IT/data structure/14. Data Structure - Queue (Linked List Implementation).mp4' },
                { title: 'Circular Queue', url: '../Courses/IT/data structure/15. Data Structure - Circular Queue.mp4' },
                { title: 'Tree 1', url: '../Courses/IT/data structure/16. Data Structure - Tree I.mp4' },
                { title: 'Tree 2', url: '../Courses/IT/data structure/17. Data Structure - Tree II.mp4' },
                { title: 'Binary Tree', url: '../Courses/IT/data structure/18. Data Structure - Binary Tree I.mp4' },
                { title: 'Binary Search Tree', url: '../Courses/IT/data structure/19. Data Structure - Binary Search Tree (BST).mp4' },
                { title: 'Heap', url: '../Courses/IT/data structure/20. Data Structure - Heap I (Introduction).mp4' },
                { title: 'Heap Operations', url: '../Courses/IT/data structure/21. Data Structure - Heap II (Min and Max).mp4' },
                { title: 'Graph 1', url: '../Courses/IT/data structure/22. Data Structure - Graph I.mp4' },
                { title: 'Graph 2', url: '../Courses/IT/data structure/23. Data Structure - Graph II.mp4' },
                { title: 'Hash Table', url: '../Courses/IT/data structure/24. Data Structure - Hash Table.mp4' },
                { title: 'Sorting Intro', url: '../Courses/IT/data structure/25. Data Structure - Sorting Intro.mp4' },
                { title: 'Bubble Sort', url: '../Courses/IT/data structure/26. Data Structure - Bubble Sort.mp4' },
                { title: 'Selection Sort', url: '../Courses/IT/data structure/27. Data Structure - Selection Sort.mp4' },
                { title: 'Insertion Sort', url: '../Courses/IT/data structure/28. Data Structure - Insertion Sort.mp4' },
                { title: 'Merge Sort', url: '../Courses/IT/data structure/29. Data Structure - Merge Sort.mp4' },
                { title: 'Quick Sort', url: '../Courses/IT/data structure/30. Data Structure - Quick Sort.mp4' },
                { title: 'Searching Intro', url: '../Courses/IT/data structure/31. Data Structure - Searching Intro.mp4' },
                { title: 'Sequential Search', url: '../Courses/IT/data structure/32. Data Structure - Sequential Search.mp4' },
                { title: 'Binary Search', url: '../Courses/IT/data structure/33. Data Structure - Binary Search.mp4' },
                { title: 'Algorithm Efficiency', url: '../Courses/IT/data structure/34. Data Structure - Algorithm Efficiency.mp4' },
                { title: 'BFS Algorithm', url: '../Courses/IT/data structure/35. Data Structure - BFS Algorithm.mp4' },
                { title: 'DFS Algorithm', url: '../Courses/IT/data structure/36. Data Structure - DFS Algorithm.mp4' },
                { title: 'Dijkstra Algorithm', url: '../Courses/IT/data structure/37. Data Structure - Dijkstra Algorithm.mp4' }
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

const { useState, useEffect, useRef } = React;

// --- Icons (Lucide-inspired SVGs) ---
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>;
const InfoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>;
const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const FileTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>;

// --- Shared Components ---

const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded-md ${className}`}></div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 opacity-100">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                        <XCircleIcon />
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

// --- Views ---

const AttendanceView = ({ showToast }) => {
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('present');

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="flex gap-4 mb-8">
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="flex flex-col md:flex-row gap-6">
                    <Skeleton className="h-48 flex-1 rounded-2xl" />
                    <Skeleton className="h-48 w-full md:w-1/3 rounded-2xl" />
                </div>
                <Skeleton className="h-64 w-full rounded-2xl mt-6" />
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in-up">
            <div className="flex flex-wrap gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex gap-4 flex-wrap">
                    <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 outline-none focus:border-brand focus:ring-1 focus:ring-brand">
                        <option>الصف الأول المتوسط (أ)</option>
                        <option>الصف الأول المتوسط (ب)</option>
                    </select>
                    <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 outline-none focus:border-brand" />
                </div>
                <button className="px-6 py-2 bg-brand text-white rounded-lg text-sm font-bold shadow-md hover:bg-brand-light transition-colors" onClick={() => showToast('تم تحديث البيانات بنجاح', 'success')}>تحديث البيانات</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <CheckCircleIcon className="text-brand" /> تسجيل الحضور اليومي
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button onClick={() => { setStatus('present'); showToast('تم تسجيل الحضور', 'success'); }} className={`flex-1 w-full flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all duration-300 ${status === 'present' ? 'border-green-500 bg-green-50 text-green-700 shadow-sm transform scale-105' : 'border-gray-100 hover:border-green-200 text-gray-500'}`}>
                            <CheckCircleIcon />
                            <span className="mt-3 font-bold text-lg">حاضر</span>
                        </button>
                        <button onClick={() => { setStatus('late'); showToast('تم تسجيل التأخير', 'warning'); }} className={`flex-1 w-full flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all duration-300 ${status === 'late' ? 'border-yellow-500 bg-yellow-50 text-yellow-700 shadow-sm transform scale-105' : 'border-gray-100 hover:border-yellow-200 text-gray-500'}`}>
                            <ClockIcon />
                            <span className="mt-3 font-bold text-lg">متأخر</span>
                        </button>
                        <button onClick={() => { setStatus('absent'); showToast('تم تسجيل الغياب', 'error'); }} className={`flex-1 w-full flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all duration-300 ${status === 'absent' ? 'border-red-500 bg-red-50 text-red-700 shadow-sm transform scale-105' : 'border-gray-100 hover:border-red-200 text-gray-500'}`}>
                            <XCircleIcon />
                            <span className="mt-3 font-bold text-lg">غائب</span>
                        </button>
                    </div>
                </div>

                {/* Percentage Chart Area */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                    <h3 className="text-sm font-bold text-gray-500 absolute top-6 right-6">نسبة الحضور الشهري</h3>
                    <div className="relative w-40 h-40 mt-8 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path className="text-gray-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="text-brand" strokeDasharray="92, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                            <span className="text-4xl font-extrabold text-gray-800">92%</span>
                            <span className="text-xs text-green-600 font-bold mt-1 flex items-center"><svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd"></path></svg> 2% من الشهر الماضي</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HomeworkView = ({ showToast }) => {
    const [loading, setLoading] = useState(true);
    const [selectedTask, setSelectedTask] = useState(null);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    
    const [tasks, setTasks] = useState([
        { id: 1, title: 'حل تمارين الرياضيات صفحة 45', subject: 'رياضيات', done: false, dueDate: 'غداً', details: 'يجب حل التمارين من 1 إلى 10 في الدفتر المدرسي بخط واضح، سيتم تقييم الواجب يوم الأحد القادم.' },
        { id: 2, title: 'قراءة قصة "الأرنب والسلحفاة" وتلخيصها', subject: 'لغة عربية', done: true, dueDate: 'اليوم', details: 'تلخيص القصة في فقرتين واستخراج الدروس المستفادة منها.' },
        { id: 3, title: 'رسم خريطة المملكة العربية السعودية', subject: 'اجتماعيات', done: false, dueDate: 'بعد يومين', details: 'استخدام ورق شفاف وتحديد المدن الرئيسية على الخريطة.' }
    ]);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 600);
        return () => clearTimeout(timer);
    }, []);

    const toggleDone = (id) => {
        setTasks(tasks.map(t => {
            if(t.id === id) {
                const newStatus = !t.done;
                if(newStatus) showToast('تم إنجاز المهمة!', 'success');
                return { ...t, done: newStatus };
            }
            return t;
        }));
    };

    if (loading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-20 w-full rounded-xl" />
                <Skeleton className="h-20 w-full rounded-xl" />
                <Skeleton className="h-20 w-full rounded-xl" />
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <BookOpenIcon className="text-brand" /> الواجبات والمهام
                </h2>
                <button onClick={() => setAddModalOpen(true)} className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-brand-light transition-colors shadow-sm">
                    + إضافة ملاحظة
                </button>
            </div>
            
            <div className="space-y-4">
                {tasks.map(task => (
                    <div key={task.id} className={`p-4 rounded-xl border transition-all duration-300 ${task.done ? 'bg-gray-50 border-gray-200' : 'bg-white border-brand/20 hover:border-brand shadow-sm group'}`}>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <button onClick={() => toggleDone(task.id)} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors ${task.done ? 'bg-brand border-brand text-white' : 'border-gray-300 group-hover:border-brand/50'}`}>
                                    {task.done && <CheckCircleIcon style={{width: '16px', height: '16px'}} />}
                                </button>
                                <div>
                                    <h3 className={`font-semibold text-lg ${task.done ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{task.title}</h3>
                                    <div className="flex items-center gap-3 mt-1.5">
                                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-brand/10 text-brand">{task.subject}</span>
                                        <span className="text-xs font-medium text-gray-500 flex items-center gap-1"><CalendarIcon style={{width:'12px', height:'12px'}}/> الاستحقاق: {task.dueDate}</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setSelectedTask(task)} className="text-sm font-bold text-brand hover:text-white px-4 py-2 rounded-lg hover:bg-brand transition-colors border border-brand/20 bg-brand/5">
                                التفاصيل
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={!!selectedTask} onClose={() => setSelectedTask(null)} title="تفاصيل الواجب">
                {selectedTask && (
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-3 py-1 bg-brand/10 text-brand rounded-lg text-sm font-bold">{selectedTask.subject}</span>
                            <span className="text-sm text-gray-500 font-medium">الاستحقاق: {selectedTask.dueDate}</span>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-3">{selectedTask.title}</h4>
                        <p className="text-gray-600 text-base leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">{selectedTask.details}</p>
                        <div className="mt-8 flex justify-end gap-3">
                            {!selectedTask.done && (
                                <button onClick={() => { toggleDone(selectedTask.id); setSelectedTask(null); }} className="px-5 py-2.5 bg-brand text-white font-bold rounded-lg hover:bg-brand-light transition-colors shadow-sm">
                                    تحديد كمنجز
                                </button>
                            )}
                            <button onClick={() => setSelectedTask(null)} className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors">
                                إغلاق
                            </button>
                        </div>
                    </div>
                )}
            </Modal>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="إضافة ملاحظة واجب">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">عنوان الملاحظة</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all" placeholder="مثال: مراجعة الوحدة الأولى..." />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">التفاصيل</label>
                        <textarea className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all h-24 resize-none" placeholder="اكتب تفاصيل الملاحظة هنا..."></textarea>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button onClick={() => { setAddModalOpen(false); showToast('تمت الإضافة بنجاح', 'success'); }} className="px-5 py-2.5 bg-brand text-white font-bold rounded-lg hover:bg-brand-light shadow-sm">إضافة</button>
                        <button onClick={() => setAddModalOpen(false)} className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200">إلغاء</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

const LibraryView = ({ showToast }) => {
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(null);

    const materials = [
        { id: 1, title: 'كتاب الرياضيات', subtitle: 'الفصل الأول', size: '15.4 MB', date: '12 أكتوبر 2026', color: 'bg-blue-600' },
        { id: 2, title: 'العلوم المبسط', subtitle: 'ملخص شامل', size: '3.2 MB', date: '05 أكتوبر 2026', color: 'bg-green-600' },
        { id: 3, title: 'لغتي الجميلة', subtitle: 'أوراق عمل', size: '1.8 MB', date: '28 سبتمبر 2026', color: 'bg-brand' },
        { id: 4, title: 'تاريخ المملكة', subtitle: 'كتاب الطالب', size: '8.7 MB', date: '15 سبتمبر 2026', color: 'bg-amber-600' }
    ];

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 900);
        return () => clearTimeout(timer);
    }, []);

    const handleDownload = (id) => {
        setDownloading(id);
        setTimeout(() => {
            setDownloading(null);
            showToast('تم تحميل الكتاب بنجاح', 'success');
        }, 1500);
    };

    if (loading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1,2,3,4].map(i => <Skeleton key={i} className="h-64 w-full rounded-2xl" />)}
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FileTextIcon className="text-brand" /> المكتبة والمناهج الدراسية
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {materials.map(mat => (
                    <div key={mat.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                        {/* Book Cover Simulation */}
                        <div className={`h-40 ${mat.color} relative overflow-hidden flex flex-col justify-end p-4 text-white`}>
                            <div className="absolute top-0 right-0 p-4 opacity-20"><BookOpenIcon style={{width:'64px', height:'64px'}}/></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <h3 className="relative z-10 font-bold text-lg leading-tight">{mat.title}</h3>
                            <p className="relative z-10 text-xs opacity-90 mt-1">{mat.subtitle}</p>
                        </div>
                        {/* Book Metadata */}
                        <div className="p-4">
                            <div className="flex justify-between items-center text-xs font-medium text-gray-500 mb-4">
                                <span className="bg-gray-100 px-2 py-1 rounded">{mat.size}</span>
                                <span>آخر تحديث: {mat.date}</span>
                            </div>
                            <button 
                                onClick={() => handleDownload(mat.id)}
                                disabled={downloading === mat.id}
                                className={`w-full py-2.5 rounded-lg text-sm font-bold flex justify-center items-center gap-2 transition-all duration-300 ${downloading === mat.id ? 'bg-green-100 text-green-700' : 'bg-brand/10 text-brand hover:bg-brand hover:text-white'}`}
                            >
                                {downloading === mat.id ? (
                                    <><div className="w-4 h-4 border-2 border-green-700 border-t-transparent rounded-full animate-spin"></div> جاري التحميل...</>
                                ) : (
                                    <><DownloadIcon style={{width:'16px', height:'16px'}}/> تحميل الملف</>
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const BehavioralView = () => {
    const [loading, setLoading] = useState(true);

    const logs = [
        { id: 1, type: 'positive', title: 'مشاركة متميزة', details: 'شارك الطالب بفعالية عالية في نقاش حصة العلوم.', teacher: 'أ. محمد عبد الله', date: '18 أكتوبر 2026', time: '10:30 صباحاً', points: '+5' },
        { id: 2, type: 'warning', title: 'تأخير عن الحصة', details: 'دخول متأخر لحصة الرياضيات بعد الفسحة.', teacher: 'أ. خالد السالم', date: '15 أكتوبر 2026', time: '11:15 صباحاً', points: '-2' },
        { id: 3, type: 'positive', title: 'مساعدة زميل', details: 'قام بمساعدة زميله في فهم المسألة الرياضية.', teacher: 'أ. خالد السالم', date: '12 أكتوبر 2026', time: '09:00 صباحاً', points: '+10' },
        { id: 4, type: 'positive', title: 'أداء ممتاز في الاختبار', details: 'حصول الطالب على الدرجة النهائية في اختبار لغتي النصفي.', teacher: 'أ. فهد الدوسري', date: '05 أكتوبر 2026', time: '08:00 صباحاً', points: '+20' },
    ];

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 700);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="space-y-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-24 w-full rounded-xl" />
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 animate-fade-in-up max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2 pb-4 border-b border-gray-100">
                <UserIcon className="text-brand" /> السجل السلوكي للطالب
            </h2>
            
            <div className="relative border-r-4 border-gray-100 pr-8 mr-4 space-y-10">
                {logs.map((log, index) => (
                    <div key={log.id} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        {/* Timeline dot */}
                        <div className={`absolute -right-[43px] top-1.5 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${log.type === 'positive' ? 'bg-green-500' : 'bg-red-500'}`}>
                        </div>
                        
                        <div className={`p-5 rounded-2xl border transition-shadow hover:shadow-md ${log.type === 'positive' ? 'bg-green-50/30 border-green-100' : 'bg-red-50/30 border-red-100'}`}>
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className={`text-lg font-bold ${log.type === 'positive' ? 'text-green-800' : 'text-red-800'}`}>{log.title}</h3>
                                    <p className="text-sm text-gray-600 mt-1 font-medium">{log.details}</p>
                                </div>
                                <div className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg font-black text-xl border ${log.type === 'positive' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                                    {log.points}
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200/50 text-xs font-bold text-gray-500">
                                <span className="flex items-center gap-1 bg-white px-2 py-1 rounded shadow-sm border border-gray-100"><UserIcon style={{width:'14px', height:'14px'}}/> المعلم: {log.teacher}</span>
                                <span className="flex items-center gap-1"><CalendarIcon style={{width:'14px', height:'14px'}}/> {log.date}</span>
                                <span className="flex items-center gap-1"><ClockIcon style={{width:'14px', height:'14px'}}/> {log.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const MessagingView = ({ showToast }) => {
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [chat, setChat] = useState([
        { id: 1, sender: 'teacher', text: 'السلام عليكم ورحمة الله وبركاته، أرجو إبلاغكم بأن الطالب مستواه ممتاز في المشاركة اليوم.', time: '10:00 ص' },
        { id: 2, sender: 'parent', text: 'وعليكم السلام، شكراً لك أستاذ محمد على جهودك.', time: '10:15 ص' }
    ]);
    const chatEndRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!loading && chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chat, loading]);

    const handleSend = (e) => {
        e.preventDefault();
        if(!message.trim()) return;
        
        const newMsg = { id: Date.now(), sender: 'parent', text: message, time: new Date().toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'}) };
        setChat([...chat, newMsg]);
        setMessage('');
        
        // Simulate teacher reply
        setTimeout(() => {
            setChat(prev => [...prev, { id: Date.now(), sender: 'teacher', text: 'أهلاً بك، سأقوم بالتواصل معك في أقرب وقت. شكراً لاهتمامك.', time: new Date().toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'}) }]);
            showToast('رسالة جديدة من المعلم', 'info');
        }, 3000);
    };

    if (loading) {
        return (
            <div className="h-[600px] bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
                <Skeleton className="h-16 w-full rounded-xl mb-6" />
                <div className="flex-1 space-y-4">
                    <Skeleton className="h-16 w-3/4 rounded-xl self-end" />
                    <Skeleton className="h-16 w-3/4 rounded-xl" />
                </div>
                <Skeleton className="h-14 w-full rounded-xl mt-6" />
            </div>
        );
    }

    return (
        <div className="h-[650px] bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden animate-fade-in-up max-w-4xl mx-auto">
            {/* Chat Header */}
            <div className="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center z-10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center text-white"><UserIcon /></div>
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 text-lg">أ. محمد عبد الله</h3>
                        <p className="text-xs font-bold text-green-600">متصل الآن</p>
                    </div>
                </div>
                <span className="text-sm font-bold text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">معلم العلوم</span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-6 overflow-y-auto bg-[#F8FAFC] space-y-6">
                <div className="text-center text-xs font-bold text-gray-400 my-4 bg-white px-4 py-1 rounded-full mx-auto w-max shadow-sm border border-gray-100">اليوم</div>
                {chat.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'parent' ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-[75%] rounded-2xl p-4 shadow-sm relative ${msg.sender === 'parent' ? 'bg-brand text-white rounded-br-sm' : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'}`}>
                            <p className="text-[15px] leading-relaxed">{msg.text}</p>
                            <span className={`text-[10px] mt-2 block ${msg.sender === 'parent' ? 'text-brand-light' : 'text-gray-400'}`}>{msg.time}</span>
                        </div>
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-3">
                <input 
                    type="text" 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتب رسالتك هنا..." 
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand focus:ring-1 focus:ring-brand font-medium"
                />
                <button type="submit" className={`p-3 rounded-xl flex items-center justify-center transition-all ${message.trim() ? 'bg-brand text-white shadow-md hover:bg-brand-light' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                    <SendIcon style={{transform: 'rotate(180deg)'}} /> {/* Rotate for RTL */}
                </button>
            </form>
        </div>
    );
};

// --- Main Application Components ---

const App = () => {
    const [activeView, setActiveView] = useState('attendance');
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [toasts, setToasts] = useState([]);

    // Toast System
    const showToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    const renderView = () => {
        switch(activeView) {
            case 'attendance': return <AttendanceView showToast={showToast} />;
            case 'homework': return <HomeworkView showToast={showToast} />;
            case 'library': return <LibraryView showToast={showToast} />;
            case 'behavior': return <BehavioralView />;
            case 'messages': return <MessagingView showToast={showToast} />;
            default: return <AttendanceView showToast={showToast} />;
        }
    };

    const navItems = [
        { id: 'attendance', label: 'سجل الحضور', icon: <CheckCircleIcon /> },
        { id: 'homework', label: 'الواجبات', icon: <BookOpenIcon /> },
        { id: 'library', label: 'المكتبة والمناهج', icon: <FileTextIcon /> },
        { id: 'behavior', label: 'السجل السلوكي', icon: <ShieldIcon /> },
        { id: 'messages', label: 'المراسلات', icon: <MessageIcon /> },
    ];

    const notificationData = [
        { id: 1, type: 'warning', text: 'إنذار: غياب غير مبرر يوم الخميس', time: 'منذ ساعة', color: 'bg-red-50 text-red-600 border-red-100' },
        { id: 2, type: 'homework', text: 'تم إضافة واجب جديد في مادة الرياضيات', time: 'منذ ساعتين', color: 'bg-yellow-50 text-yellow-600 border-yellow-100' },
        { id: 3, type: 'event', text: 'إشعار: رحلة مدرسية الأسبوع القادم', time: 'أمس', color: 'bg-green-50 text-green-600 border-green-100' }
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
            {/* Global Toasts */}
            <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
                {toasts.map(toast => (
                    <div key={toast.id} className="animate-fade-in-up bg-gray-900 text-white px-6 py-3 rounded-xl shadow-2xl font-bold flex items-center gap-3">
                        {toast.type === 'success' && <CheckCircleIcon style={{color:'#4ade80'}}/>}
                        {toast.type === 'error' && <XCircleIcon style={{color:'#f87171'}}/>}
                        {toast.type === 'warning' && <AlertTriangleIcon style={{color:'#facc15'}}/>}
                        {toast.type === 'info' && <InfoIcon style={{color:'#60a5fa'}}/>}
                        {toast.message}
                    </div>
                ))}
            </div>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 right-0 z-50 w-72 bg-white border-l border-gray-100 shadow-[0_0_40px_rgba(0,0,0,0.05)] transform transition-transform duration-300 ease-in-out flex flex-col ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'} lg:static lg:shrink-0`}>
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white"><ShieldIcon /></div>
                        <h1 className="text-2xl font-black text-gray-900 tracking-wide">الرقيب</h1>
                    </div>
                    <button className="lg:hidden text-gray-500" onClick={() => setSidebarOpen(false)}><XCircleIcon/></button>
                </div>
                
                <div className="p-6 flex items-center gap-4 bg-gray-50/50 m-4 rounded-2xl border border-gray-100">
                    <div className="w-12 h-12 bg-white border-2 border-brand/20 shadow-sm rounded-full flex items-center justify-center text-brand">
                        <UserIcon />
                    </div>
                    <div>
                        <p className="font-bold text-gray-900 text-sm">أحمد الفلاني</p>
                        <p className="text-xs font-semibold text-brand mt-0.5">ولي أمر الطالب: خالد</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-2 space-y-2 overflow-y-auto">
                    <p className="px-4 text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">القائمة الرئيسية</p>
                    {navItems.map(item => (
                        <button 
                            key={item.id}
                            onClick={() => { setActiveView(item.id); setSidebarOpen(false); }}
                            className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 font-bold text-[15px] ${activeView === item.id ? 'bg-brand text-white shadow-md shadow-brand/20' : 'text-gray-600 hover:bg-gray-50 hover:text-brand'}`}
                        >
                            <span className={activeView === item.id ? 'text-white' : 'text-gray-400'}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>
                <div className="p-6 border-t border-gray-100">
                    <p className="text-xs text-center text-gray-400 font-medium">نظام الرقيب المدرسي © 2026</p>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                {/* Top Navbar */}
                <header className="bg-white border-b border-gray-100 shadow-sm h-20 flex items-center justify-between px-4 sm:px-8 z-30 sticky top-0">
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg" onClick={() => setSidebarOpen(true)}>
                            <MenuIcon />
                        </button>
                        <h2 className="text-xl font-black text-gray-800 hidden sm:block">
                            {navItems.find(i => i.id === activeView)?.label || 'الرئيسية'}
                        </h2>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* Smart Notification Dropdown */}
                        <div className="relative">
                            <button 
                                onClick={() => setNotificationsOpen(!notificationsOpen)}
                                className="relative p-2.5 rounded-xl hover:bg-gray-50 border border-gray-100 text-gray-600 transition-colors duration-200 focus:outline-none"
                            >
                                <BellIcon />
                                <span className="absolute top-2 right-2 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
                            </button>
                            
                            {notificationsOpen && (
                                <div className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transform origin-top-left transition-all z-50">
                                    <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                        <h3 className="font-bold text-gray-800">التنبيهات</h3>
                                        <span className="text-xs font-bold bg-brand text-white px-2 py-0.5 rounded-full">3 جديد</span>
                                    </div>
                                    <div className="max-h-80 overflow-y-auto">
                                        {notificationData.map(notif => (
                                            <div key={notif.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer`}>
                                                <div className={`text-xs font-bold mb-1.5 px-2 py-0.5 rounded inline-block border ${notif.color}`}>
                                                    {notif.type === 'warning' ? 'إنذار' : notif.type === 'homework' ? 'واجب' : 'حدث'}
                                                </div>
                                                <p className="text-sm font-semibold text-gray-800 leading-snug">{notif.text}</p>
                                                <span className="text-xs text-gray-400 mt-2 block font-medium">{notif.time}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-3 text-center border-t border-gray-100 hover:bg-gray-50 cursor-pointer text-brand text-sm font-bold">
                                        عرض كل التنبيهات
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        <div className="h-10 w-10 bg-brand-light/20 rounded-xl flex items-center justify-center text-brand font-bold border border-brand/20">
                            أ.ف
                        </div>
                    </div>
                </header>

                {/* Main View Area */}
                <main className="flex-1 p-4 sm:p-8 overflow-y-auto relative">
                    <div className="max-w-6xl mx-auto">
                        {renderView()}
                    </div>
                </main>
            </div>
        </div>
    );
};

// --- Animations Injection ---
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(15px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
        animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    /* Hide scrollbar for a cleaner look while keeping functionality */
    ::-webkit-scrollbar {
        width: 6px;
    }
    ::-webkit-scrollbar-track {
        background: transparent; 
    }
    ::-webkit-scrollbar-thumb {
        background: #cbd5e1; 
        border-radius: 10px;
    }
    ::-webkit-scrollbar-thumb:hover {
        background: #94a3b8; 
    }
    body {
        font-family: 'Tajawal', sans-serif;
    }
`;
document.head.appendChild(style);

ReactDOM.render(<App />, document.getElementById('root'));

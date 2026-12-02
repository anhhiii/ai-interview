import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MainLayout } from '../layouts/MainLayout';
import {
  Sparkles, CheckCircle2,
  ArrowRight, ArrowLeft, BrainCircuit,
  Briefcase, Building2, FileText,
  UserCircle, Settings2, Target, 
  ChevronRight, Trash2, Plus,
   Rocket, Zap, ChevronDown, Upload,
  Smile, GraduationCap, Medal, Star, ShieldCheck, Trophy, Volume2,
  Check,
  Video,
  MessageSquare
} from 'lucide-react';
import { cn } from '../shared/utils/cn';
import { useCvs } from '../features/cvs/hooks/useCvs';
import { ExperienceLevel, InterviewLanguage, InterviewMode, InterviewPersona } from '../shared/types/interview';
import { useInterviewAi } from '../features/interviews/hooks/useInterviewAI';
import { PERSONA_DETAILS } from '../shared/constants/personas';
import { LoadingIndicator } from '../shared/components/LoadingIndicator';

const InterviewSetupPage: React.FC = () => {
  const navigate = useNavigate();
  const { cvs, uploadCv, isUploading } = useCvs();
  const { setupInterviewMutation } = useInterviewAi();
  const [step, setStep] = useState(1);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);

  const loadingSteps = [
    "Đang nạp hồ sơ CV và phân tích kỹ năng chuyên môn...",
    "Đang giải cấu trúc Mô tả Công việc (JD)...",
    "Đang thiết kế bộ câu hỏi cốt lõi cá nhân hóa...",
    "Đang đồng bộ cấu trúc câu hỏi theo thang đo kỹ năng...",
    "Người phỏng vấn đang kiểm tra tài liệu và chuẩn bị phòng phỏng vấn..."
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (setupInterviewMutation.isPending) {
      interval = setInterval(() => {
        setLoadingStepIdx((prev) => (prev + 1) % loadingSteps.length);
      }, 2500);
    } else {
      setLoadingStepIdx(0);
    }
    return () => clearInterval(interval);
  }, [setupInterviewMutation.isPending]);

  const [formData, setFormData] = useState({
    jobTitle: '',
    companyName: '',
    jdText: '',
    selectedCvId: '',
    level: ExperienceLevel.JUNIOR,
    language: InterviewLanguage.VIETNAMESE,
    persona: InterviewPersona.PROFESSIONAL,
    duration: 30,
    difficulty: 3,
    mode: InterviewMode.VIDEO,
    skills: [] as string[],
    newSkill: ''
  });

  const levels = [
    { id: ExperienceLevel.INTERN, name: 'Intern', icon: GraduationCap, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: ExperienceLevel.FRESHER, name: 'Fresher', icon: Star, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: ExperienceLevel.JUNIOR, name: 'Junior', icon: Medal, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: ExperienceLevel.MIDDLE, name: 'Middle', icon: Target, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: ExperienceLevel.SENIOR, name: 'Senior', icon: Trophy, color: 'text-rose-500', bg: 'bg-rose-50' },
  ];

  const personas = [
    {
      id: InterviewPersona.PROFESSIONAL,
      name: PERSONA_DETAILS[InterviewPersona.PROFESSIONAL].name,
      title: 'Chuyên nghiệp',
      desc: 'Nghiêm túc, tập trung vào phương pháp STAR và tư duy hệ thống.',
      icon: UserCircle,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      avatar: PERSONA_DETAILS[InterviewPersona.PROFESSIONAL].avatar,
      previewAudio: PERSONA_DETAILS[InterviewPersona.PROFESSIONAL].previewAudio
    },
    {
      id: InterviewPersona.FRIENDLY,
      name: PERSONA_DETAILS[InterviewPersona.FRIENDLY].name,
      title: 'Hỗ trợ',
      desc: 'Tông giọng khích lệ, giúp bạn xây dựng sự tự tin khi trả lời.',
      icon: Sparkles,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      avatar: PERSONA_DETAILS[InterviewPersona.FRIENDLY].avatar,
      previewAudio: PERSONA_DETAILS[InterviewPersona.FRIENDLY].previewAudio
    },
    {
      id: InterviewPersona.STRICT,
      name: PERSONA_DETAILS[InterviewPersona.STRICT].name,
      title: 'Áp lực',
      desc: 'Đặt câu hỏi dồn dập, xoáy sâu vào các điểm yếu và lỗi logic.',
      icon: Target,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      avatar: PERSONA_DETAILS[InterviewPersona.STRICT].avatar,
      previewAudio: PERSONA_DETAILS[InterviewPersona.STRICT].previewAudio
    },
    {
      id: InterviewPersona.CHEERFUL,
      name: PERSONA_DETAILS[InterviewPersona.CHEERFUL].name,
      title: 'Vui vẻ',
      desc: 'Năng lượng tích cực, tạo không khí thoải mái như một buổi cafe.',
      icon: Smile,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      avatar: PERSONA_DETAILS[InterviewPersona.CHEERFUL].avatar,
      previewAudio: PERSONA_DETAILS[InterviewPersona.CHEERFUL].previewAudio
    },
  ];

  const languages = [
    { id: InterviewLanguage.VIETNAMESE, name: 'Tiếng Việt', flag: '🇻🇳' },
    { id: InterviewLanguage.ENGLISH, name: 'English', flag: '🇺🇸' },
    { id: InterviewLanguage.BILINGUAL, name: 'Song ngữ', flag: '🌍' },
  ];

  const steps = [
    { id: 1, title: 'Bối cảnh & JD', icon: Briefcase, desc: 'Vị trí bạn đang ứng tuyển là gì?' },
    { id: 2, title: 'Kinh nghiệm', icon: FileText, desc: 'Chọn CV và trình độ của bạn' },
    { id: 3, title: 'Thông số phiên', icon: Settings2, desc: 'Thiết lập cách thức phỏng vấn' },
    { id: 4, title: 'Người phỏng vấn', icon: UserCircle, desc: 'Chọn đối thủ và ngôn ngữ' },
  ];

  if (setupInterviewMutation.isPending) {
    return (
      <LoadingIndicator 
        type="ai"
        title="Khởi tạo phòng phỏng vấn AI"
        subtitle="Mẹo: Hãy hít một hơi thật sâu, bình tĩnh đọc kỹ câu hỏi và trả lời đúng trọng tâm để đạt điểm đánh giá cao nhất."
        fullScreen={true}
        aiSteps={[
          "Phân tích yêu cầu công việc (JD)...",
          "Tổng hợp dữ liệu hồ sơ (CV)...",
          "Khởi tạo hệ thống đánh giá theo thời gian thực...",
          "Tải dữ liệu Persona phỏng vấn...",
          "Thiết lập môi trường phỏng vấn thành công..."
        ]}
      />
    );
  }

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      setupInterviewMutation.mutate({
        cvId: formData.selectedCvId,
        jobDescriptionId: null, // Có thể cập nhật ID template nếu dùng sau này
        customJdText: formData.jdText || null,
        position: formData.jobTitle,
        nameCompany: formData.companyName || null,
        level: formData.level,
        language: formData.language,
        mode: formData.mode,
        duration: formData.duration,
        difficulty: formData.difficulty,
        persona: formData.persona,
        focusSkills: formData.skills,
      }, {
        onSuccess: (res: any) => {
          const targetRoute = formData.mode === InterviewMode.VIDEO ? '/interview/video' : '/interview/chat';
          navigate(`${targetRoute}?sessionId=${res.id}`);
        }
      });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const result = await uploadCv({ file, title: file.name });
        setFormData({ ...formData, selectedCvId: result.id });
      } catch (error) {
        console.error("Upload failed", error);
      }
    }
  };

  return (
    <MainLayout hideSearch={true} fullHeight={true} maxWidth="1600px" className="px-4 lg:px-8 pt-2 overflow-hidden bg-[#fafafa]">

      <div className="flex gap-6 h-[calc(100vh-100px)] p-3">

        {/* LEFT COLUMN: Guide & Steps */}
        <div className="w-[26%] flex flex-col bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-24 right-0 w-48 h-48 bg-blue-400/10 rounded-full blur-[60px]" />
          </div>

          <div className="relative z-10 flex flex-col h-full p-6 lg:p-8">
            <div className="mb-10">
              
              <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                Thiết lập <span className="text-primary">Phiên tập</span>
              </h1>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-2">
              {steps.map((s) => {
                const isActive = step === s.id;
                const isCompleted = step > s.id;
                const Icon = s.icon;

                return (
                  <div key={s.id} className="relative group/step">
                    <button
                      onClick={() => s.id < step && setStep(s.id)}
                      className={cn(
                        "w-full flex items-center gap-4 p-5 rounded-2xl transition-all text-left border",
                        isActive
                          ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-primary/20"
                          : "bg-transparent border-transparent hover:bg-gray-50"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                        isActive ? "bg-primary text-white" : isCompleted ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
                      )}>
                        {isCompleted ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                      </div>
                      <div className="flex-1">
                        <p className={cn(
                          "text-[10px] font-bold uppercase",
                          isActive ? "text-primary" : "text-gray-400"
                        )}>Bước 0{s.id}</p>
                        <h4 className={cn(
                          "text-sm font-bold",
                          isActive ? "text-gray-900" : "text-gray-500"
                        )}>{s.title}</h4>
                      </div>

                      <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 w-48 p-3 bg-gray-900 text-white text-[10px] rounded-xl opacity-0 group-hover/step:opacity-100 pointer-events-none transition-all z-50 shadow-xl translate-x-2 group-hover/step:translate-x-0">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45" />
                        <p className="font-medium leading-relaxed">{s.desc}</p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3 text-gray-400 hover:text-primary transition-colors cursor-help group/tip relative">
              <Zap size={16} />
              <span className="text-[11px] font-bold uppercase">Mẹo thiết lập</span>
              <div className="absolute bottom-full left-0 mb-4 w-64 p-4 bg-white border border-gray-100 shadow-2xl rounded-2xl opacity-0 group-hover/tip:opacity-100 pointer-events-none transition-all z-50">
                <p className="text-[11px] text-gray-600 leading-relaxed font-medium">
                  Chọn CV có kinh nghiệm liên quan nhất đến vị trí bạn đang ứng tuyển để AI có thể đưa ra các câu hỏi chuyên sâu và chính xác.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Form Area */}
        <div className="flex-1 flex flex-col bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden relative">

          <div className="h-16 border-b border-gray-100 px-8 flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-1.5">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" />
                  </div>
                ))}
              </div>
              <span className="text-[12px] font-bold text-gray-400">2,400+ ứng viên đang luyện tập</span>
            </div>
            <button onClick={() => navigate(-1)} className="text-[12px] font-bold text-gray-400 hover:text-rose-500 transition-colors flex items-center gap-2">
              THOÁT <ArrowRight size={14} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-10 lg:p-14 custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="max-w-3xl mx-auto w-full"
              >
                {/* Step 1: Context */}
                {step === 1 && (
                  <div className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[13px] font-bold text-gray-900">Vị trí ứng tuyển <span className="text-rose-500">*</span></label>
                        <div className="relative">
                          <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="text"
                            maxLength={100}
                            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-sm font-medium"
                            placeholder="Ví dụ: Senior Frontend Engineer"
                            value={formData.jobTitle}
                            onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[13px] font-bold text-gray-900">Tên công ty <span className="text-gray-400 font-normal">(Tùy chọn)</span></label>
                        <div className="relative">
                          <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="text"
                            maxLength={100}
                            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-sm font-medium"
                            placeholder="Ví dụ: Google, TechCorp..."
                            value={formData.companyName}
                            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="text-[13px] font-bold text-gray-900">Mô tả công việc (JD)</label>
                        <span className="text-[10px] font-bold text-gray-300">ĐỘNG CƠ AI V4.2</span>
                      </div>
                      <div className="relative">
                        <textarea
                          maxLength={3000}
                          className="w-full p-8 rounded-3xl bg-gray-50 border border-gray-100 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-sm font-medium min-h-[300px] leading-relaxed"
                          placeholder="Dán nội dung JD vào đây để AI phân tích các yêu cầu, kỹ năng và trách nhiệm..."
                          value={formData.jdText}
                          onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                        />
                        <div className="absolute bottom-6 right-6">
                          <div className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-400 shadow-sm">
                            {formData.jdText.length} / 3000 ký tự
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Experience */}
                {step === 2 && (
                  <div className="space-y-12">
                    {/* CV Selection */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">Chọn CV của bạn</h3>
                        <p className="text-sm text-gray-400">Hồ sơ sử dụng cho phiên này</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {cvs.map((cv: any) => (
                          <button
                            key={cv.id}
                            onClick={() => setFormData({ ...formData, selectedCvId: cv.id })}
                            className={cn(
                              "p-5 rounded-2xl border-2 text-left transition-all relative flex items-center gap-4",
                              formData.selectedCvId === cv.id
                                ? "border-primary bg-primary/[0.02] shadow-lg shadow-primary/5"
                                : "border-gray-50 bg-gray-50/50 hover:border-gray-100 hover:bg-white"
                            )}
                          >
                            <div className="w-10 h-10 bg-white rounded-lg border border-gray-100 flex items-center justify-center text-primary shadow-sm">
                              <FileText size={20} />
                            </div>
                            <div className="flex-1 overflow-hidden">
                              <h4 className="text-sm font-bold text-gray-900 truncate">{cv.title || 'CV chưa đặt tên'}</h4>
                              <p className="text-[11px] text-gray-400 mt-0.5">Tải lên ngày: {new Date(cv.createdAt).toLocaleDateString('vi-VN')}</p>
                            </div>
                            {formData.selectedCvId === cv.id && (
                              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center">
                                <Check size={14} />
                              </div>
                            )}
                          </button>
                        ))}
                        <label className="p-5 rounded-2xl border-2 border-dashed border-gray-200 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/[0.02] transition-all flex flex-col items-center justify-center gap-2 min-h-[100px]">
                          <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileUpload} />
                          {isUploading ? (
                            <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                          ) : (
                            <>
                              <Upload size={20} className="text-gray-400" />
                              <span className="text-[11px] font-bold text-gray-500 uppercase">Tải lên mới</span>
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Level Selection */}
                    <div className="space-y-6 border-t border-gray-50 pt-10">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">Trình độ của bạn</h3>
                        <p className="text-sm text-gray-400">Lựa chọn cấp độ hiện tại của bạn</p>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {levels.map((lvl) => {
                          const isActive = formData.level === lvl.id;
                          const Icon = lvl.icon;
                          return (
                            <button
                              key={lvl.id}
                              onClick={() => setFormData({ ...formData, level: lvl.id })}
                              className={cn(
                                "flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group",
                                isActive
                                  ? "border-primary bg-primary/[0.02] shadow-md shadow-primary/5"
                                  : "border-gray-50 bg-gray-50/50 hover:border-gray-100 hover:bg-white"
                              )}
                            >
                              <div className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110",
                                isActive ? "bg-primary text-white" : `${lvl.bg} ${lvl.color}`
                              )}>
                                <Icon size={20} />
                              </div>
                              <span className={cn(
                                "text-xs font-bold transition-colors",
                                isActive ? "text-primary" : "text-gray-500"
                              )}>{lvl.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-6 bg-primary/[0.03] rounded-3xl border border-primary/10 flex items-start gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                        <BrainCircuit size={20} className="text-primary" />
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        AI sẽ cân đối bộ câu hỏi và tiêu chí đánh giá dựa trên trình độ **{formData.level}** mà bạn đã chọn.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 3: Parameters */}
                {step === 3 && (
                  <div className="space-y-10">
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-900">Hình thức phỏng vấn</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { id: InterviewMode.VIDEO, name: 'Video Call', desc: 'Giao diện gọi video, hội thoại trực tiếp bằng giọng nói.', icon: Video },
                          { id: InterviewMode.TEXT, name: 'Nhắn tin', desc: 'Giao diện chat, trả lời bằng văn bản.', icon: MessageSquare },
                        ].map((m) => {
                          const isActive = formData.mode === m.id;
                          const Icon = m.icon;
                          return (
                            <button
                              key={m.id}
                              onClick={() => setFormData({ ...formData, mode: m.id as any })}
                              className={cn(
                                "flex items-start gap-4 p-6 rounded-2xl border-2 transition-all relative group",
                                isActive
                                  ? "border-primary bg-primary/[0.02] shadow-lg shadow-primary/5"
                                  : "border-gray-50 bg-gray-50/50 hover:border-gray-100 hover:bg-white"
                              )}
                            >
                              <div className={cn(
                                "w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-110",
                                isActive ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                              )}>
                                <Icon size={24} />
                              </div>
                              <div className="text-left flex-1">
                                <h4 className="text-base font-bold text-gray-900 mb-1">{m.name}</h4>
                                <p className="text-[11px] text-gray-400 leading-relaxed">{m.desc}</p>
                              </div>
                              {isActive && (
                                <div className="absolute top-4 right-4 w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center">
                                  <Check size={12} />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-gray-50 pt-10">
                      <div className="space-y-6">
                        <h3 className="text-lg font-bold text-gray-900">Độ khó hội thoại</h3>
                        <div className="grid grid-cols-5 gap-2">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <button
                              key={lvl}
                              onClick={() => setFormData({ ...formData, difficulty: lvl })}
                              className={cn(
                                "h-14 rounded-xl border-2 font-bold transition-all flex items-center justify-center",
                                formData.difficulty === lvl
                                  ? "border-primary bg-primary text-white"
                                  : "border-gray-100 bg-gray-50/50 text-gray-400 hover:bg-white"
                              )}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-6">
                        <h3 className="text-lg font-bold text-gray-900">Thời lượng (Phút)</h3>
                        <div className="grid grid-cols-4 gap-2">
                          {[15, 30, 45, 60].map(m => (
                            <button
                              key={m}
                              onClick={() => setFormData({ ...formData, duration: m })}
                              className={cn(
                                "h-14 rounded-xl border-2 font-bold transition-all flex items-center justify-center text-xs",
                                formData.duration === m
                                  ? "border-primary bg-primary text-white"
                                  : "border-gray-100 bg-gray-50/50 text-gray-400 hover:bg-white"
                              )}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6 border-t border-gray-50 pt-10">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-900">Kỹ năng cần tập trung</h3>
                      </div>
                      <div className="p-6 rounded-[24px] bg-gray-50/30 border border-gray-100 flex flex-wrap gap-2 content-start min-h-[100px]">
                        {formData.skills.map(skill => (
                          <div key={skill} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-[11px] font-bold flex items-center gap-2 shadow-sm group">
                            {skill}
                            <button onClick={() => setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) })} className="text-gray-300 group-hover:text-rose-500 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/50 border border-dashed border-gray-300 rounded-xl focus-within:border-primary/50 focus-within:bg-white transition-all">
                          <input
                            type="text"
                            maxLength={50}
                            placeholder="+ Thêm..."
                            className="bg-transparent outline-none text-[11px] font-bold w-20 text-gray-900 placeholder:text-gray-300"
                            value={formData.newSkill}
                            onChange={(e) => setFormData({ ...formData, newSkill: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && formData.newSkill.trim()) {
                                setFormData({ ...formData, skills: [...formData.skills, formData.newSkill.trim()], newSkill: '' });
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: AI Persona */}
                {step === 4 && (
                  <div className="space-y-12">
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <h3 className="text-xl font-bold text-gray-900">Chọn người phỏng vấn</h3>
                        <p className="text-gray-400 text-sm">Mỗi nhân vật mang một phong cách đối thoại riêng biệt</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {personas.map((p) => {
                          const isActive = formData.persona === p.id;
                          return (
                            <div
                              key={p.id}
                              role="button"
                              tabIndex={0}
                              onClick={() => setFormData({ ...formData, persona: p.id })}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setFormData({ ...formData, persona: p.id });
                                }
                              }}
                              className={cn(
                                "flex flex-col p-2 rounded-3xl border-2 transition-all relative group overflow-hidden h-full cursor-pointer text-left",
                                isActive
                                  ? "border-primary bg-primary/[0.02] shadow-lg shadow-primary/5"
                                  : "border-gray-50 bg-gray-50/50 hover:border-gray-100 hover:bg-white"
                              )}
                            >
                              <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden mb-4 relative">
                                <img
                                  src={p.avatar}
                                  alt={p.name}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className={cn(
                                  "absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center shadow-lg",
                                  isActive ? "bg-primary text-white" : "bg-white/80 backdrop-blur text-gray-400"
                                )}>
                                  {isActive ? <Check size={16} /> : <p.icon size={16} />}
                                </div>
                                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-between">
                                  <div>
                                    <p className="text-white font-bold text-sm">{p.name}</p>
                                    <p className="text-white/70 text-[10px]">{p.title}</p>
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const isEn = formData.language === InterviewLanguage.ENGLISH || formData.language === InterviewLanguage.BILINGUAL;
                                      const audioSrc = isEn ? p.previewAudio.replace('.mp3', '-en.mp3') : p.previewAudio;
                                      const audio = new Audio(audioSrc);
                                      audio.play();
                                    }}
                                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-primary flex items-center justify-center backdrop-blur-md transition-all group/play border border-white/20"
                                    title="Nghe thử giọng"
                                  >
                                    <Volume2 size={14} className="text-white group-hover:scale-110 transition-transform" />
                                  </button>
                                </div>
                              </div>
                              <div className="px-3 pb-4">
                                <p className="text-[11px] text-gray-500 leading-relaxed text-left line-clamp-2">{p.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="space-y-8 border-t border-gray-50 pt-12">
                      <div className="text-center">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">Ngôn ngữ giao tiếp</h3>
                        <p className="text-gray-400 text-sm">Lựa chọn ngôn ngữ sử dụng trong phiên</p>
                      </div>
                      <div className="flex justify-center gap-4">
                        {languages.map(lang => (
                          <button
                            key={lang.id}
                            onClick={() => setFormData({ ...formData, language: lang.id })}
                            className={cn(
                              "px-8 h-16 rounded-2xl border-2 transition-all flex items-center gap-3 font-bold text-sm active:scale-95",
                              formData.language === lang.id
                                ? "border-primary bg-primary/5 text-primary shadow-md"
                                : "border-gray-50 text-gray-400 bg-gray-50/30 hover:bg-white hover:border-gray-100"
                            )}
                          >
                            <span className="text-2xl">{lang.flag}</span>
                            {lang.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="h-20 border-t border-gray-100 px-10 flex items-center justify-between shrink-0 bg-white/95 backdrop-blur-md z-20">
            <button
              onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}
              className="flex items-center gap-2 px-6 h-12 rounded-xl font-bold text-[13px] text-gray-400 hover:bg-gray-100 hover:text-gray-800 transition-all active:scale-95"
            >
              <ArrowLeft size={16} /> {step === 1 ? 'HUỶ BỎ' : 'QUAY LẠI'}
            </button>
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-1.5 mr-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    step === i ? "w-8 bg-primary" : step > i ? "w-1.5 bg-green-500" : "w-1.5 bg-gray-100"
                  )} />
                ))}
              </div>
              {step < 4 ? (
                <button
                  onClick={handleNext}
                  disabled={(step === 1 && !formData.jobTitle.trim()) || (step === 2 && !formData.selectedCvId)}
                  className="flex items-center gap-2 bg-primary text-white h-12 px-10 rounded-xl font-bold text-[13px] shadow-lg shadow-primary/20 hover:bg-primary-deep hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-30 uppercase"
                >
                  TIẾP THEO <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={setupInterviewMutation.isPending}
                  className="flex items-center gap-3 bg-primary text-white h-13 px-12 rounded-xl font-bold text-sm shadow-xl shadow-primary/20 hover:bg-primary-deep hover:scale-[1.02] active:scale-95 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {setupInterviewMutation.isPending ? 'ĐANG KHỞI TẠO...' : 'BẮT ĐẦU PHỎNG VẤN'}
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default InterviewSetupPage;

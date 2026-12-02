import { PrismaClient, ExperienceLevel } from '@prisma/client';

const prisma = new PrismaClient();

const COMPANIES = [
  'FPT Software',
  'Viettel Digital',
  'VNG Corporation',
  'Tiki Corporation',
  'Momo (M_Service)',
  'Shopee Vietnam',
  'Techcombank',
  'VPBank',
  'GHTK (Giao Hàng Tiết Kiệm)',
  'Vingroup',
  'CMC Global',
  'NashTech Vietnam',
  'KMS Technology',
  'Base.vn',
  'MISA JSC',
  'One Mount Group',
];

const LOCATIONS = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hà Nội (Hybrid)', 'TP.HCM (Hybrid)'];

interface LevelTemplate {
  level: ExperienceLevel;
  label: string;
  salary: string;
  employmentType: string;
  isRemote: boolean;
  yearsExp: string;
  aiFocus: string;
}

const LEVEL_TEMPLATES: LevelTemplate[] = [
  {
    level: ExperienceLevel.INTERN,
    label: 'Thực tập sinh (Intern)',
    salary: '3 - 6 triệu',
    employmentType: 'Thực tập / Part-time',
    isRemote: false,
    yearsExp: 'Không yêu cầu kinh nghiệm (Sinh viên năm 3, 4 hoặc mới tốt nghiệp)',
    aiFocus:
      'Đánh giá kiến thức nền tảng, thái độ học hỏi, tư duy giải quyết vấn đề cơ bản và khả năng làm việc nhóm.',
  },
  {
    level: ExperienceLevel.JUNIOR,
    label: 'Junior',
    salary: '10 - 18 triệu',
    employmentType: 'Toàn thời gian',
    isRemote: true,
    yearsExp: '1 - 2 năm kinh nghiệm thực tế',
    aiFocus:
      'Đánh giá khả năng tự chủ công việc, nắm vững quy trình nghiệp vụ cốt lõi, xử lý tình huống thực tế và giao tiếp hiệu quả.',
  },
  {
    level: ExperienceLevel.MIDDLE,
    label: 'Middle',
    salary: '18 - 30 triệu',
    employmentType: 'Toàn thời gian',
    isRemote: false,
    yearsExp: '2 - 4 năm kinh nghiệm chuyên sâu',
    aiFocus:
      'Đánh giá chiều sâu chuyên môn, tối ưu hiệu suất/quy trình, khả năng xử lý các bài toán phức tạp và phối hợp liên phòng ban.',
  },
  {
    level: ExperienceLevel.SENIOR,
    label: 'Senior',
    salary: '30 - 55 triệu',
    employmentType: 'Toàn thời gian',
    isRemote: true,
    yearsExp: 'Từ 4 - 5+ năm kinh nghiệm trở lên',
    aiFocus:
      'Đánh giá tư duy chiến lược, thiết kế hệ thống/quy trình quy mô lớn, khả năng dẫn dắt đội nhóm (mentoring) và giải quyết khủng hoảng.',
  },
];

async function main() {
  console.log('🚀 Bắt đầu seed dữ liệu JobTemplate cho các vị trí...');

  const positions = await prisma.jobCategory.findMany({
    where: { type: 'POSITION' },
    include: { parent: true },
  });

  if (positions.length === 0) {
    console.log('⚠️ Không tìm thấy POSITION nào trong JobCategory.');
    return;
  }

  console.log(`📌 Tìm thấy ${positions.length} vị trí (POSITION). Đang tạo dữ liệu...`);

  const jobsToInsert: any[] = [];

  for (let i = 0; i < positions.length; i++) {
    const pos = positions[i];
    const industryName = pos.parent?.name || 'Chuyên môn';

    for (let j = 0; j < LEVEL_TEMPLATES.length; j++) {
      const tpl = LEVEL_TEMPLATES[j];
      const companyName = COMPANIES[(i + j) % COMPANIES.length];
      const location = tpl.isRemote
        ? 'Remote (Làm việc từ xa)'
        : LOCATIONS[(i + j) % LOCATIONS.length];
      const title = `${tpl.label} ${pos.name}`;

      const responsibilities = [
        `- Tham gia triển khai và vận hành các công việc chuyên môn thuộc mảng ${pos.name} (${industryName}).`,
        `- Phối hợp chặt chẽ với các thành viên trong team và các phòng ban liên quan để đảm bảo tiến độ và chất lượng công việc.`,
        `- Nghiên cứu, đề xuất các giải pháp cải tiến quy trình, nâng cao hiệu quả công việc cho vị trí ${pos.name}.`,
        `- Báo cáo tiến độ định kỳ và thực hiện các nhiệm vụ khác theo phân công của quản lý trực tiếp.`,
      ].join('\n');

      const requirements = [
        `- Trình độ: ${tpl.yearsExp} ở vị trí ${pos.name} hoặc tương đương.`,
        `- Nắm vững kiến thức chuyên môn và các công cụ phổ biến trong lĩnh vực ${industryName}.`,
        `- Có tư duy logic, khả năng phân tích và giải quyết vấn đề tốt.`,
        `- Kỹ năng giao tiếp, làm việc nhóm và tinh thần trách nhiệm cao.`,
      ].join('\n');

      const benefits = [
        `- Mức lương cạnh tranh: ${tpl.salary} (xem xét tăng lương định kỳ hàng năm).`,
        `- Thưởng tháng 13, thưởng hiệu suất theo quý/năm và các dịp lễ Tết.`,
        `- Đầy đủ chế độ BHXH, BHYT, BHTN và gói bảo hiểm sức khỏe cao cấp.`,
        `- Môi trường làm việc năng động, cơ hội thăng tiến rõ ràng và được tài trợ các khóa học nâng cao chuyên môn.`,
      ].join('\n');

      const aiExtractedContext = `Vị trí tuyển dụng: ${title} tại ${companyName}.
Ngành nghề: ${industryName} - Chuyên môn: ${pos.name}.
Cấp bậc: ${tpl.level} (${tpl.yearsExp}).
Hình thức làm việc: ${tpl.isRemote ? 'Remote' : 'Onsite/Hybrid'} tại ${location}.
Trọng tâm đánh giá phỏng vấn AI: ${tpl.aiFocus}
Tiêu chí cốt lõi cần kiểm tra:
1. Kiến thức nền tảng và kinh nghiệm thực tế liên quan đến ${pos.name}.
2. Tư duy xử lý tình huống thực tế phù hợp với cấp bậc ${tpl.level}.
3. Kỹ năng giao tiếp, phối hợp nhóm và mức độ phù hợp văn hóa doanh nghiệp.`;

      jobsToInsert.push({
        title,
        companyName,
        location,
        salaryRange: tpl.salary,
        employmentType: tpl.employmentType,
        experienceLevel: tpl.level,
        isRemote: tpl.isRemote,
        categoryId: pos.id,
        responsibilities,
        requirements,
        benefits,
        aiExtractedContext,
        isHotJob: j === 1 || j === 3,
      });
    }
  }

  // Insert theo batch 50 bản ghi để tránh quá tải kết nối MongoDB
  const batchSize = 50;
  let insertedCount = 0;
  for (let i = 0; i < jobsToInsert.length; i += batchSize) {
    const batch = jobsToInsert.slice(i, i + batchSize);
    const res = await prisma.jobTemplate.createMany({
      data: batch,
    });
    insertedCount += res.count;
  }

  console.log(`✅ Đã thêm thành công ${insertedCount} JobTemplate vào database!`);
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed jobs:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

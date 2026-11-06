import { PrismaClient, UserStatus, CategoryType } from '@prisma/client';
import bcrypt from 'bcryptjs';
import process from 'node:process';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@gmail.com';
  const adminPassword = 'adminpassword123';
  const candidateEmail = 'candidate@gmail.com';
  const candidatePassword = 'candidate123';

  console.log('🚀 Đang mã hóa mật khẩu tài khoản mặc định...');
  const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);
  const hashedCandidatePassword = await bcrypt.hash(candidatePassword, 10);

  // 1. Tạo tài khoản Admin bằng upsert
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      role: 'ADMIN',
      password: hashedAdminPassword,
      status: UserStatus.ACTIVE,
      emailVerifiedAt: new Date(),
    },
    create: {
      email: adminEmail,
      fullName: 'System Administrator',
      password: hashedAdminPassword,
      role: 'ADMIN',
      status: UserStatus.ACTIVE,
      emailVerifiedAt: new Date(),
    },
  });

  console.log('✅ Tài khoản Admin đã sẵn sàng!');
  console.log(`📧 Email: ${admin.email}`);
  console.log(`🔑 Password: ${adminPassword}`);
  console.log(`📌 Status: ${admin.status}`);

  // 2. Tạo tài khoản Candidate bằng upsert
  const candidate = await prisma.user.upsert({
    where: { email: candidateEmail },
    update: {
      role: 'CANDIDATE',
      password: hashedCandidatePassword,
      status: UserStatus.ACTIVE,
      emailVerifiedAt: new Date(),
    },
    create: {
      email: candidateEmail,
      fullName: 'John Doe',
      password: hashedCandidatePassword,
      role: 'CANDIDATE',
      status: UserStatus.ACTIVE,
      creditsBalance: 3,
      emailVerifiedAt: new Date(),
    },
  });

  console.log('✅ Tài khoản Candidate đã sẵn sàng!');
  console.log(`📧 Email: ${candidate.email}`);
  console.log(`🔑 Password: ${candidatePassword}`);

  // 3. Khởi tạo Gói dịch vụ mẫu (Subscription Packages)
  console.log('📦 Đang khởi tạo các gói dịch vụ mẫu...');
  const defaultPackages = [
    {
      name: 'Khởi Động',
      tagline: 'Trải nghiệm nhanh',
      price: 49000,
      oldPrice: 99000,
      durationDays: 7,
      credits: 10,
      isPopular: false,
      icon: 'rocket_launch',
      features: [
        '1 lượt mô phỏng phỏng vấn thực tế',
        '10 lượt luyện tập từng câu hỏi',
        'Phản hồi AI cơ bản',
        'Câu hỏi theo ngành nghề',
      ],
    },
    {
      name: 'Chinh Phục',
      tagline: 'Được chọn nhiều nhất',
      price: 199000,
      oldPrice: 299000,
      durationDays: 30,
      credits: 50,
      isPopular: true,
      icon: 'military_tech',
      features: [
        '10 lượt mô phỏng phỏng vấn thực tế',
        '50 lượt luyện tập từng câu hỏi',
        'AI Feedback chi tiết & chuyên sâu',
        'Báo cáo kỹ năng sau mỗi buổi',
        'Ưu tiên câu hỏi mới nhất',
      ],
    },
    {
      name: 'Bứt Phá',
      tagline: 'Dành cho người nghiêm túc',
      price: 499000,
      oldPrice: 799000,
      durationDays: 90,
      credits: 150,
      isPopular: false,
      icon: 'diamond',
      features: [
        '30 lượt mô phỏng phỏng vấn thực tế',
        'Không giới hạn luyện tập câu hỏi',
        'Hỗ trợ tối ưu CV bằng AI (5 lượt)',
        'Phân tích biểu cảm khuôn mặt',
        'Tư vấn lộ trình sự nghiệp',
      ],
    },
    {
      name: 'Đỉnh Cao',
      tagline: 'Toàn bộ sức mạnh AI',
      price: 999000,
      oldPrice: 1499000,
      durationDays: 180,
      credits: -1,
      isPopular: false,
      icon: 'auto_awesome',
      features: [
        'Không giới hạn mọi tính năng',
        'Tối ưu CV không giới hạn',
        'Hỗ trợ 1-1 từ chuyên gia',
        'Truy cập thư viện câu hỏi VIP',
        'Huy hiệu "Master" trên hồ sơ',
      ],
    },
  ];

  for (const pkg of defaultPackages) {
    const existing = await prisma.subscriptionPackage.findFirst({
      where: { name: pkg.name },
    });
    if (!existing) {
      await prisma.subscriptionPackage.create({
        data: {
          ...pkg,
          isActive: true,
        },
      });
    }
  }
  console.log('✅ Các gói dịch vụ đã được cập nhật!');

  // 4. Khởi tạo Danh mục ngành nghề phân cấp mẫu (Job Categories: Group -> Industry -> Position)
  console.log('🏷️ Đang khởi tạo cây danh mục ngành nghề mẫu...');

  const categoriesData = [
    {
      groupName: 'Công nghệ thông tin & Phần mềm',
      industries: [
        {
          industryName: 'Kỹ thuật phần mềm (Software Engineering)',
          positions: [
            'Frontend Developer',
            'Backend Developer',
            'Fullstack Developer',
            'Mobile Developer (iOS/Android)',
            'DevOps & Cloud Engineer',
            'QA / QC / Test Automation Engineer',
            'Software Architect',
            'Embedded / IoT Developer',
          ],
        },
        {
          industryName: 'Trí tuệ nhân tạo & Khoa học dữ liệu',
          positions: [
            'AI / Machine Learning Engineer',
            'Data Analyst',
            'Data Scientist',
            'Data Engineer',
            'Prompt Engineer / GenAI Specialist',
            'Computer Vision Engineer',
            'NLP Engineer',
          ],
        },
        {
          industryName: 'An toàn thông tin & Quản trị mạng',
          positions: [
            'Cybersecurity Analyst (SOC)',
            'Penetration Tester / Security Engineer',
            'Network & System Administrator',
            'Cloud Solutions Architect',
          ],
        },
        {
          industryName: 'Quản lý sản phẩm & Phân tích nghiệp vụ',
          positions: [
            'Product Manager (PM)',
            'Product Owner (PO)',
            'Business Analyst (IT BA)',
            'Scrum Master / Agile Coach',
            'UI/UX Designer',
            'Product Designer',
          ],
        },
      ],
    },
    {
      groupName: 'Kinh doanh & Bán hàng',
      industries: [
        {
          industryName: 'Bán hàng B2B & Phát triển đối tác',
          positions: [
            'B2B Sales Executive',
            'Business Development Specialist (BDR)',
            'Key Account Manager (KAM)',
            'Sales Manager / Giám đốc kinh doanh',
            'Channel Partner Executive',
          ],
        },
        {
          industryName: 'Bán hàng B2C & Bán lẻ',
          positions: [
            'Retail Store Manager / Cửa hàng trưởng',
            'B2C Sales Consultant',
            'Telesales / Telemarketing Executive',
            'E-commerce Sales Executive',
          ],
        },
        {
          industryName: 'Chăm sóc & Trải nghiệm khách hàng (CX/CS)',
          positions: [
            'Customer Support Specialist',
            'Customer Success Manager (CSM)',
            'Call Center Supervisor',
            'Client Relations Specialist',
          ],
        },
      ],
    },
    {
      groupName: 'Marketing, Truyền thông & Thương hiệu',
      industries: [
        {
          industryName: 'Digital & Performance Marketing',
          positions: [
            'Performance Marketing Specialist (Ads)',
            'SEO Specialist',
            'Growth Hacker / Growth Marketer',
            'Social Media Specialist',
            'Email & CRM Marketing Specialist',
          ],
        },
        {
          industryName: 'Sáng tạo nội dung & Truyền thông đại chúng',
          positions: [
            'Content Writer / Copywriter',
            'Brand Executive / Brand Manager',
            'Public Relations (PR) Specialist',
            'Video Editor / Motion Graphic Designer',
            'Event & Activation Specialist',
          ],
        },
      ],
    },
    {
      groupName: 'Tài chính, Ngân hàng & Kế toán',
      industries: [
        {
          industryName: 'Kế toán & Kiểm toán',
          positions: [
            'Kế toán tổng hợp (General Accountant)',
            'Kế toán thuế (Tax Accountant)',
            'Kế toán công nợ & kho',
            'Kiểm toán viên (Auditor)',
            'Kế toán trưởng (Chief Accountant)',
          ],
        },
        {
          industryName: 'Tài chính & Đầu tư',
          positions: [
            'Chuyên viên Phân tích tài chính (Financial Analyst)',
            'Chuyên viên Quản lý rủi ro (Risk Management)',
            'Chuyên viên Tư vấn đầu tư chứng khoán',
            'Chuyên viên Định giá & M&A',
          ],
        },
        {
          industryName: 'Dịch vụ Ngân hàng & Bảo hiểm',
          positions: [
            'Giao dịch viên ngân hàng (Teller)',
            'Chuyên viên Tín dụng (Credit Officer)',
            'Chuyên viên Quan hệ khách hàng cá nhân (RM)',
            'Chuyên viên Thẩm định bảo hiểm',
          ],
        },
      ],
    },
    {
      groupName: 'Nhân sự & Quản trị doanh nghiệp',
      industries: [
        {
          industryName: 'Quản trị nhân lực (Human Resources)',
          positions: [
            'Talent Acquisition / IT Recruiter',
            'C&B Specialist (Lương & Phúc lợi)',
            'L&D Specialist (Đào tạo & Phát triển)',
            'HR Business Partner (HRBP)',
            'HR Generalist / HR Manager',
          ],
        },
        {
          industryName: 'Hành chính & Vận hành văn phòng',
          positions: [
            'Operations Executive / Quản lý vận hành',
            'Trợ lý Giám đốc (Executive Assistant)',
            'Chuyên viên Hành chính (Admin Officer)',
            'Compliance & Legal Officer (Pháp chế)',
          ],
        },
      ],
    },
    {
      groupName: 'Chuỗi cung ứng & Xuất nhập khẩu (Logistics)',
      industries: [
        {
          industryName: 'Xuất nhập khẩu & Giao nhận',
          positions: [
            'Chuyên viên Xuất nhập khẩu (Import-Export Executive)',
            'Nhân viên Chứng từ Logistics (Docs Specialist)',
            'Chuyên viên Khai báo hải quan (Customs Specialist)',
            'Forwarding Sales Executive',
          ],
        },
        {
          industryName: 'Thu mua & Quản lý kho vận (Supply Chain)',
          positions: [
            'Chuyên viên Mua hàng (Procurement / Purchasing)',
            'Quản lý Kho bãi (Warehouse Supervisor)',
            'Supply Chain Planning Specialist',
            'Điều phối vận tải (Transport Coordinator)',
          ],
        },
      ],
    },
  ];

  for (const groupDef of categoriesData) {
    let group = await prisma.jobCategory.findFirst({
      where: { name: groupDef.groupName, type: CategoryType.GROUP },
    });
    if (!group) {
      group = await prisma.jobCategory.create({
        data: { name: groupDef.groupName, type: CategoryType.GROUP },
      });
    }

    for (const indDef of groupDef.industries) {
      let industry = await prisma.jobCategory.findFirst({
        where: { name: indDef.industryName, parentId: group.id, type: CategoryType.INDUSTRY },
      });
      if (!industry) {
        industry = await prisma.jobCategory.create({
          data: { name: indDef.industryName, type: CategoryType.INDUSTRY, parentId: group.id },
        });
      }

      for (const posName of indDef.positions) {
        const exists = await prisma.jobCategory.findFirst({
          where: { name: posName, parentId: industry.id, type: CategoryType.POSITION },
        });
        if (!exists) {
          await prisma.jobCategory.create({
            data: { name: posName, type: CategoryType.POSITION, parentId: industry.id },
          });
        }
      }
    }
  }

  console.log('✅ Cây danh mục ngành nghề 3 cấp đã sẵn sàng!');
  console.log('🎉 Hoàn tất quá trình seeding dữ liệu!');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi Seeder:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const MODERN_CHARCOAL_GOLD_HTML = `
<div class="cv-container" style="display: flex; min-height: 1122px; width: 100%; font-family: 'Inter', 'Segoe UI', sans-serif; background: #ffffff; color: #1f2937;">
  <!-- CỘT TRÁI -->
  <div style="width: 34%; background-color: #2c353d; color: #f3f4f6; padding: 32px 24px; box-sizing: border-box;">
    <div style="text-align: center; margin-bottom: 24px;">
      <img src="https://i.pravatar.cc/300?img=12" alt="Avatar" style="width: 140px; height: 140px; object-fit: cover; border-radius: 6px; border: 2px solid #d4a84f; margin: 0 auto;" />
    </div>

    <div style="margin-bottom: 24px;">
      <h1 style="font-size: 22px; font-weight: 700; color: #d4a84f; margin: 0 0 4px 0;">{{fullName}}</h1>
      <p style="font-size: 13px; color: #d4a84f; opacity: 0.9; margin: 0;">{{jobTitle}}</p>
    </div>

    <!-- Thông tin cá nhân -->
    <div style="margin-bottom: 22px;">
      <h3 style="font-size: 13px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin-bottom: 10px;">{{#if isEnglish}}Contact{{else}}Thông tin cá nhân{{/if}}</h3>
      {{#if contact.phone}}<p style="font-size: 12px; margin: 4px 0;">📞 {{contact.phone}}</p>{{/if}}
      {{#if contact.email}}<p style="font-size: 12px; margin: 4px 0; word-break: break-all;">✉️ {{contact.email}}</p>{{/if}}
      {{#if contact.address}}<p style="font-size: 12px; margin: 4px 0;">📍 {{contact.address}}</p>{{/if}}
    </div>

    <!-- Kỹ năng -->
    {{#if hardSkills.length}}
    <div style="margin-bottom: 22px;">
      <h3 style="font-size: 13px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin-bottom: 10px;">{{#if isEnglish}}Technical Skills{{else}}Kỹ năng{{/if}}</h3>
      {{#if isGroupedSkills}}
      <ul style="padding-left: 16px; margin: 0; font-size: 12px; line-height: 1.6; color: #f3f4f6;">
        {{#each hardSkills}}<li style="margin-bottom: 6px;">{{this}}</li>{{/each}}
      </ul>
      {{else}}
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        {{#each hardSkills}}<span style="background: rgba(212, 168, 79, 0.15); color: #f3f4f6; border: 1px solid rgba(212, 168, 79, 0.4); padding: 2px 8px; border-radius: 4px; font-size: 11px;">{{this}}</span>{{/each}}
      </div>
      {{/if}}
    </div>
    {{/if}}

    <!-- Chứng chỉ -->
    {{#if certifications.length}}
    <div style="margin-bottom: 22px;">
      <h3 style="font-size: 13px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin-bottom: 10px;">{{#if isEnglish}}Certifications{{else}}Chứng chỉ{{/if}}</h3>
      <ul style="padding-left: 16px; margin: 0; font-size: 12px; line-height: 1.6;">
        {{#each certifications}}
        <li>{{#if this.name}}<strong>{{this.name}}</strong>{{#if this.issuer}} - {{this.issuer}}{{/if}}{{#if this.year}} ({{this.year}}){{/if}}{{else if this.title}}<strong>{{this.title}}</strong>{{else}}{{this}}{{/if}}</li>
        {{/each}}
      </ul>
    </div>
    {{/if}}

    <!-- Ngôn ngữ -->
    {{#if languages.length}}
    <div style="margin-bottom: 22px;">
      <h3 style="font-size: 13px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin-bottom: 10px;">{{#if isEnglish}}Languages{{else}}Ngôn ngữ{{/if}}</h3>
      <ul style="padding-left: 16px; margin: 0; font-size: 12px; line-height: 1.6;">
        {{#each languages}}
        <li>{{#if this.name}}{{this.name}}{{#if this.level}} ({{this.level}}){{/if}}{{else}}{{this}}{{/if}}</li>
        {{/each}}
      </ul>
    </div>
    {{/if}}
  </div>

  <!-- CỘT PHẢI -->
  <div style="width: 66%; padding: 32px 30px; box-sizing: border-box;">
    {{#if objective}}
    <div style="margin-bottom: 22px;">
      <h2 style="font-size: 15px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin: 0 0 10px 0;">{{#if isEnglish}}Career Objective{{else}}Mục tiêu nghề nghiệp{{/if}}</h2>
      <p style="font-size: 12.5px; line-height: 1.6; margin: 0; color: #374151;">{{objective}}</p>
    </div>
    {{/if}}

    {{#if experiences.length}}
    <div style="margin-bottom: 22px;">
      <h2 style="font-size: 15px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin: 0 0 12px 0;">{{#if isEnglish}}Work Experience{{else}}Kinh nghiệm làm việc{{/if}}</h2>
      {{#each experiences}}
      <div style="margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 13px;">
          <span>{{#if this.role}}{{this.role}}{{else}}{{this.position}}{{/if}}</span>
          <span style="color: #4b5563;">{{this.period}}</span>
        </div>
        <div style="font-size: 12.5px; font-weight: 600; color: #111827; margin: 2px 0 6px 0;">{{this.company}}</div>
        {{#if this.details.length}}
        <ul style="padding-left: 16px; margin: 0; font-size: 12px; line-height: 1.55; color: #374151;">
          {{#each this.details}}<li>{{this}}</li>{{/each}}
        </ul>
        {{else if this.description}}
        <p style="font-size: 12px; line-height: 1.55; margin: 0; white-space: pre-line; color: #374151;">{{this.description}}</p>
        {{/if}}
      </div>
      {{/each}}
    </div>
    {{/if}}

    {{#if projects.length}}
    <div style="margin-bottom: 22px;">
      <h2 style="font-size: 15px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin: 0 0 12px 0;">{{#if isEnglish}}Projects{{else}}Dự án{{/if}}</h2>
      {{#each projects}}
      <div style="margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 13px;">
          <span>{{this.name}}{{#if this.role}} | <span style="font-weight: 500; font-style: italic;">{{this.role}}</span>{{/if}}</span>
          {{#if this.period}}<span style="color: #4b5563;">{{this.period}}</span>{{/if}}
        </div>
        {{#if this.details.length}}
        <ul style="padding-left: 16px; margin: 4px 0 0 0; font-size: 12px; line-height: 1.55; color: #374151;">
          {{#each this.details}}<li>{{this}}</li>{{/each}}
        </ul>
        {{else if this.description}}
        <p style="font-size: 12px; line-height: 1.55; margin: 4px 0 0 0; color: #374151;">{{this.description}}</p>
        {{/if}}
      </div>
      {{/each}}
    </div>
    {{/if}}

    {{#if education.length}}
    <div style="margin-bottom: 22px;">
      <h2 style="font-size: 15px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin: 0 0 10px 0;">{{#if isEnglish}}Education{{else}}Học vấn{{/if}}</h2>
      {{#each education}}
      <div style="margin-bottom: 10px;">
        <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 13px;">
          <span>{{this.degree}}</span>
          <span style="color: #4b5563;">{{this.period}}</span>
        </div>
        <div style="font-size: 12.5px; color: #374151;">{{this.school}}</div>
      </div>
      {{/each}}
    </div>
    {{/if}}

    {{#if activities.length}}
    <div>
      <h2 style="font-size: 15px; font-weight: 700; color: #d4a84f; border-bottom: 1px solid #d4a84f; padding-bottom: 4px; margin: 0 0 10px 0;">{{#if isEnglish}}Activities{{else}}Hoạt động{{/if}}</h2>
      <ul style="padding-left: 16px; margin: 0; font-size: 12px; line-height: 1.6; color: #374151;">
        {{#each activities}}
        <li>{{#if this.name}}<strong>{{this.name}}</strong>{{#if this.role}} - {{this.role}}{{/if}}{{#if this.period}} ({{this.period}}){{/if}}{{else if this.title}}<strong>{{this.title}}</strong>{{#if this.organization}} - {{this.organization}}{{/if}}{{else}}{{this}}{{/if}}</li>
        {{/each}}
      </ul>
    </div>
    {{/if}}
  </div>
</div>
`;

const HARVARD_CLASSIC_HTML = `
<div class="cv-harvard" style="padding: 36px 42px; font-family: 'Georgia', 'Times New Roman', serif; background: #ffffff; color: #111827; min-height: 1122px; box-sizing: border-box;">
  <!-- Header căn giữa chuẩn Harvard -->
  <div style="text-align: center; margin-bottom: 20px;">
    <h1 style="font-size: 24px; font-weight: 700; margin: 0 0 4px 0; letter-spacing: 0.5px;">{{fullName}}</h1>
    <p style="font-size: 14px; font-weight: 600; margin: 0 0 8px 0; color: #374151;">{{jobTitle}}</p>
    <div style="font-size: 12px; color: #374151;">
      {{#if contact.phone}}<span>📞 {{contact.phone}}</span>{{/if}}
      {{#if contact.email}}<span> &nbsp;|&nbsp; ✉️ {{contact.email}}</span>{{/if}}
      {{#if contact.address}}<span> &nbsp;|&nbsp; 📍 {{contact.address}}</span>{{/if}}
    </div>
  </div>

  <!-- Mục tiêu nghề nghiệp -->
  {{#if objective}}
  <div style="margin-bottom: 18px;">
    <h2 style="font-size: 13.5px; font-weight: 700; text-transform: uppercase; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 0 0 8px 0;">{{#if isEnglish}}CAREER OBJECTIVE{{else}}MỤC TIÊU NGHỀ NGHIỆP{{/if}}</h2>
    <p style="font-size: 12.5px; line-height: 1.55; margin: 0; text-align: justify;">{{objective}}</p>
  </div>
  {{/if}}

  <!-- Học vấn -->
  {{#if education.length}}
  <div style="margin-bottom: 18px;">
    <h2 style="font-size: 13.5px; font-weight: 700; text-transform: uppercase; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 0 0 8px 0;">{{#if isEnglish}}EDUCATION{{else}}HỌC VẤN{{/if}}</h2>
    {{#each education}}
    <div style="margin-bottom: 8px;">
      <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 12.5px;">
        <span>{{this.school}}</span>
        <span>{{this.period}}</span>
      </div>
      <div style="font-size: 12px; font-style: italic;">{{this.degree}}</div>
    </div>
    {{/each}}
  </div>
  {{/if}}

  <!-- Kinh nghiệm làm việc -->
  {{#if experiences.length}}
  <div style="margin-bottom: 18px;">
    <h2 style="font-size: 13.5px; font-weight: 700; text-transform: uppercase; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 0 0 8px 0;">{{#if isEnglish}}WORK EXPERIENCE{{else}}KINH NGHIỆM LÀM VIỆC{{/if}}</h2>
    {{#each experiences}}
    <div style="margin-bottom: 12px;">
      <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 12.5px;">
        <span>{{this.company}}</span>
        <span>{{this.period}}</span>
      </div>
      <div style="font-size: 12.5px; font-weight: 600; font-style: italic; margin: 2px 0 4px 0;">{{#if this.role}}{{this.role}}{{else}}{{this.position}}{{/if}}</div>
      {{#if this.details.length}}
      <ul style="padding-left: 18px; margin: 0; font-size: 12px; line-height: 1.55;">
        {{#each this.details}}<li>{{this}}</li>{{/each}}
      </ul>
      {{else if this.description}}
      <p style="font-size: 12px; line-height: 1.55; margin: 0; white-space: pre-line;">{{this.description}}</p>
      {{/if}}
    </div>
    {{/each}}
  </div>
  {{/if}}

  <!-- Dự án -->
  {{#if projects.length}}
  <div style="margin-bottom: 18px;">
    <h2 style="font-size: 13.5px; font-weight: 700; text-transform: uppercase; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 0 0 8px 0;">{{#if isEnglish}}PROJECTS{{else}}DỰ ÁN NỔI BẬT{{/if}}</h2>
    {{#each projects}}
    <div style="margin-bottom: 10px;">
      <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 12.5px;">
        <span>{{this.name}}{{#if this.role}} | <span style="font-weight: 500; font-style: italic;">{{this.role}}</span>{{/if}}</span>
        {{#if this.period}}<span>{{this.period}}</span>{{/if}}
      </div>
      {{#if this.details.length}}
      <ul style="padding-left: 18px; margin: 4px 0 0 0; font-size: 12px; line-height: 1.55;">
        {{#each this.details}}<li>{{this}}</li>{{/each}}
      </ul>
      {{else if this.description}}
      <p style="font-size: 12px; line-height: 1.5; margin: 2px 0 0 0;">{{this.description}}</p>
      {{/if}}
    </div>
    {{/each}}
  </div>
  {{/if}}

  <!-- Kỹ năng -->
  {{#if hardSkills.length}}
  <div style="margin-bottom: 18px;">
    <h2 style="font-size: 13.5px; font-weight: 700; text-transform: uppercase; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 0 0 8px 0;">{{#if isEnglish}}TECHNICAL SKILLS{{else}}KỸ NĂNG{{/if}}</h2>
    {{#if isGroupedSkills}}
    <ul style="padding-left: 18px; margin: 0; font-size: 12px; line-height: 1.65;">
      {{#each hardSkills}}<li>{{this}}</li>{{/each}}
    </ul>
    {{else}}
    <p style="font-size: 12px; line-height: 1.65; margin: 0;">
      {{#each hardSkills}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
    </p>
    {{/if}}
  </div>
  {{/if}}

  <!-- Hoạt động -->
  {{#if activities.length}}
  <div>
    <h2 style="font-size: 13.5px; font-weight: 700; text-transform: uppercase; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 0 0 8px 0;">{{#if isEnglish}}ACTIVITIES{{else}}HOẠT ĐỘNG{{/if}}</h2>
    <ul style="padding-left: 18px; margin: 0; font-size: 12px; line-height: 1.6;">
      {{#each activities}}
      <li>{{#if this.name}}<strong>{{this.name}}</strong>{{#if this.role}} - {{this.role}}{{/if}}{{#if this.period}} ({{this.period}}){{/if}}{{else if this.title}}<strong>{{this.title}}</strong>{{#if this.organization}} - {{this.organization}}{{/if}}{{else}}{{this}}{{/if}}</li>
      {{/each}}
    </ul>
  </div>
  {{/if}}
</div>
`;

async function main() {
  console.log('🚀 Đang cập nhật 2 mẫu CV vào database...');

  await prisma.cvTemplate.deleteMany({
    where: {
      name: {
        in: ['Modern Charcoal & Gold (2 Cột)', 'Harvard Classic (1 Cột ATS)'],
      },
    },
  });

  const templates = [
    {
      name: 'Modern Charcoal & Gold (2 Cột)',
      thumbnailUrl: 'https://placehold.co/400x560/2c353d/d4a84f?text=Charcoal+%26+Gold+CV',
      htmlStructure: MODERN_CHARCOAL_GOLD_HTML.trim(),
      cssStyles: '',
      isActive: true,
    },
    {
      name: 'Harvard Classic (1 Cột ATS)',
      thumbnailUrl: 'https://placehold.co/400x560/ffffff/111827?text=Harvard+Classic+CV',
      htmlStructure: HARVARD_CLASSIC_HTML.trim(),
      cssStyles: '',
      isActive: true,
    },
  ];

  const result = await prisma.cvTemplate.createMany({
    data: templates,
  });

  console.log(`✅ Đã thêm thành công ${result.count} mẫu CV!`);
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed CV templates:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

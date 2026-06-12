import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { Model } from 'mongoose'
import { getModelToken } from '@nestjs/mongoose'
import * as bcrypt from 'bcryptjs'
import { AppModule } from './app.module'
import { Admin, AdminDocument } from './modules/auth/schemas/admin.schema'
import { Project, ProjectDocument } from './modules/projects/schemas/project.schema'
import { Post, PostDocument } from './modules/posts/schemas/post.schema'
import { Testimonial, TestimonialDocument } from './modules/testimonials/schemas/testimonial.schema'
import { Settings, SettingsDocument } from './modules/settings/schemas/settings.schema'
import { TeamMember, TeamMemberDocument } from './modules/team/schemas/team-member.schema'

async function run() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] })

  const adminModel = app.get<Model<AdminDocument>>(getModelToken(Admin.name))
  const projectModel = app.get<Model<ProjectDocument>>(getModelToken(Project.name))
  const postModel = app.get<Model<PostDocument>>(getModelToken(Post.name))
  const testimonialModel = app.get<Model<TestimonialDocument>>(getModelToken(Testimonial.name))
  const settingsModel = app.get<Model<SettingsDocument>>(getModelToken(Settings.name))
  const teamModel = app.get<Model<TeamMemberDocument>>(getModelToken(TeamMember.name))

  const email = 'admin@tiqni.com'
  const password = 'Admin@123'
  const exists = await adminModel.findOne({ email }).exec()
  if (!exists) {
    const hash = await bcrypt.hash(password, 10)
    await adminModel.create({ email, password: hash })
    console.log(`Seeded admin: ${email} / ${password}`)
  } else {
    console.log(`Admin ${email} already exists`)
  }

  if ((await projectModel.countDocuments()) === 0) {
    await projectModel.create([
      {
        title: { ar: 'متجر إلكتروني — أزياء', en: 'Fashion E-commerce Store' },
        slug: 'fashion-store',
        description: {
          ar: 'منصة متجر إلكتروني متكامل ببوابة دفع ولوحة تحكم.',
          en: 'A complete e-commerce platform with payment gateway and admin dashboard.',
        },
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200',
        tags: ['Next.js', 'Stripe', 'MongoDB'],
        category: 'ecommerce',
        stackType: 'fullstack',
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com/tiqni/fashion-store',
        clientName: { ar: 'Nour Fashion', en: 'Nour Fashion' },
        challenge: {
          ar: 'احتاج العميل لمنصة متجر مرنة بأقل تكلفة وأسرع تسليم ممكن.',
          en: 'The client needed a flexible store platform with minimal cost and fastest delivery.',
        },
        solution: {
          ar: 'بنينا متجر بـ Next.js + Stripe + MongoDB مع لوحة تحكم بسيطة.',
          en: 'We built a store with Next.js + Stripe + MongoDB and a simple admin dashboard.',
        },
        results: {
          ar: 'تم الإطلاق خلال 6 أسابيع، وحقّق المتجر مبيعات تفوق 200 ألف ريال في 3 أشهر.',
          en: 'Launched in 6 weeks; the store generated over 200K SAR in sales in 3 months.',
        },
        isVisible: true,
        order: 1,
      },
      {
        title: { ar: 'تطبيق توصيل طعام', en: 'Food Delivery App' },
        slug: 'food-delivery-app',
        description: {
          ar: 'تطبيق جوال أصلي للأندرويد و iOS مع تتبّع مباشر للطلبات.',
          en: 'A native Android & iOS app with real-time order tracking.',
        },
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200',
        tags: ['React Native', 'Node.js', 'Socket.IO'],
        category: 'mobile',
        stackType: 'fullstack',
        clientName: { ar: 'FoodNow', en: 'FoodNow' },
        challenge: {
          ar: 'تتبع مباشر للطلبات على خريطة بدقة عالية مع آلاف الطلبات في اليوم.',
          en: 'Real-time map tracking with high accuracy across thousands of daily orders.',
        },
        solution: {
          ar: 'استخدمنا Socket.IO للتحديث المباشر و React Native لتطبيق سريع متعدد المنصات.',
          en: 'We used Socket.IO for live updates and React Native for a fast cross-platform app.',
        },
        results: {
          ar: 'أكثر من 50 ألف تحميل في أول 6 أشهر، تقييم 4.7 على المتاجر.',
          en: 'Over 50K downloads in the first 6 months, 4.7 store rating.',
        },
        isVisible: true,
        order: 2,
      },
      {
        title: { ar: 'موقع شركة استشارات', en: 'Consulting Company Website' },
        slug: 'consulting-website',
        description: {
          ar: 'موقع تعريفي عصري بلوحة محتوى مرنة.',
          en: 'A modern marketing site with a flexible content panel.',
        },
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200',
        tags: ['Next.js', 'Tailwind'],
        category: 'web',
        stackType: 'frontend',
        clientName: { ar: 'Bayan Consulting', en: 'Bayan Consulting' },
        isVisible: true,
        order: 3,
      },
    ])
    console.log('Seeded 3 projects')
  }

  if ((await postModel.countDocuments()) === 0) {
    await postModel.create([
      {
        title: {
          ar: 'لماذا تختار Next.js لموقعك القادم؟',
          en: 'Why choose Next.js for your next site?',
        },
        slug: 'why-nextjs',
        content: {
          ar: '<p>Next.js يجمع بين أداء عالٍ، سهولة تطوير، ودعم ممتاز للـ SEO...</p>',
          en: '<p>Next.js combines high performance, developer experience, and excellent SEO support...</p>',
        },
        excerpt: {
          ar: 'نظرة سريعة على مزايا Next.js لمشاريع الويب الحديثة.',
          en: 'A quick look at the advantages of Next.js for modern web projects.',
        },
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
        tags: ['Next.js', 'Web'],
        isPublished: true,
        publishedAt: new Date(),
      },
      {
        title: {
          ar: 'دليل سريع لبناء MVP في أسبوعين',
          en: 'A quick guide to building an MVP in two weeks',
        },
        slug: 'mvp-in-two-weeks',
        content: {
          ar: '<p>اختر النواة، اعزل المخاطر، وأطلق بسرعة...</p>',
          en: '<p>Pick the core, isolate risk, and ship fast...</p>',
        },
        excerpt: {
          ar: 'كيف تبني نسخة أولى من منتجك خلال أسبوعين فقط؟',
          en: 'How to build the first version of your product in just two weeks.',
        },
        coverImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200',
        tags: ['Startup', 'MVP'],
        isPublished: true,
        publishedAt: new Date(),
      },
    ])
    console.log('Seeded 2 posts')
  }

  if ((await testimonialModel.countDocuments()) === 0) {
    await testimonialModel.create([
      {
        clientName: { ar: 'أحمد المالكي', en: 'Ahmad Al-Maliki' },
        clientTitle: { ar: 'مدير شركة نور', en: 'CEO of Nour' },
        content: {
          ar: 'فريق تقني محترف، سلّموا المشروع قبل الموعد بكفاءة عالية.',
          en: 'A highly professional team — they delivered the project ahead of schedule with great quality.',
        },
        rating: 5,
        isVisible: true,
        order: 1,
      },
      {
        clientName: { ar: 'سارة العتيبي', en: 'Sara Al-Otaibi' },
        clientTitle: { ar: 'مؤسسة متجر سلمى', en: 'Founder of Salma Store' },
        content: {
          ar: 'تعامل راقي ودعم فني مستمر حتى بعد إطلاق المتجر.',
          en: 'Excellent treatment and continuous support even after launch.',
        },
        rating: 5,
        isVisible: true,
        order: 2,
      },
      {
        clientName: { ar: 'خالد الحربي', en: 'Khaled Al-Harbi' },
        clientTitle: { ar: 'CTO عند Bayan', en: 'CTO at Bayan' },
        content: {
          ar: 'استشارات تقنية وفّرت لنا أشهر من العمل غير الضروري.',
          en: 'Tech consulting that saved us months of unnecessary work.',
        },
        rating: 4,
        isVisible: true,
        order: 3,
      },
    ])
    console.log('Seeded 3 testimonials')
  }

  if ((await teamModel.countDocuments()) === 0) {
    await teamModel.create([
      {
        name: { ar: 'ليان الدوسري', en: 'Layan Al-Dossari' },
        role: { ar: 'مهندسة واجهات أمامية', en: 'Frontend Engineer' },
        bio: {
          ar: 'تبني واجهات سريعة وأنيقة بتجربة استخدام لا تُنسى.',
          en: 'Crafts fast, elegant interfaces with a memorable user experience.',
        },
        avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        isVisible: true,
        order: 1,
      },
      {
        name: { ar: 'يوسف الشمري', en: 'Yousef Al-Shammari' },
        role: { ar: 'مهندس خوادم وقواعد بيانات', en: 'Backend Engineer' },
        bio: {
          ar: 'يصمّم أنظمة موثوقة وقابلة للتوسّع تتحمّل ملايين الطلبات.',
          en: 'Designs reliable, scalable systems that handle millions of requests.',
        },
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        isVisible: true,
        order: 2,
      },
      {
        name: { ar: 'سارة القحطاني', en: 'Sara Al-Qahtani' },
        role: { ar: 'مطوّرة Full Stack', en: 'Full Stack Developer' },
        bio: {
          ar: 'تنقل المنتج من الفكرة إلى الإطلاق عبر الواجهة والخادم.',
          en: 'Takes products from idea to launch across front and back end.',
        },
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        isVisible: true,
        order: 3,
      },
      {
        name: { ar: 'عبدالله العنزي', en: 'Abdullah Al-Anazi' },
        role: { ar: 'مهندس واجهات أمامية', en: 'Frontend Engineer' },
        bio: {
          ar: 'مهتم بالحركة والتفاعلات الدقيقة وإمكانية الوصول.',
          en: 'Obsessed with motion, micro-interactions, and accessibility.',
        },
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        isVisible: true,
        order: 4,
      },
      {
        name: { ar: 'نورة الزهراني', en: 'Noura Al-Zahrani' },
        role: { ar: 'مهندسة خوادم', en: 'Backend Engineer' },
        bio: {
          ar: 'تبني واجهات برمجية نظيفة وبنى تحتية سحابية آمنة.',
          en: 'Builds clean APIs and secure cloud infrastructure.',
        },
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        isVisible: true,
        order: 5,
      },
      {
        name: { ar: 'فهد المطيري', en: 'Fahad Al-Mutairi' },
        role: { ar: 'مطوّر Full Stack', en: 'Full Stack Developer' },
        bio: {
          ar: 'يوازن بين تجربة المستخدم وأداء الخادم في كل مشروع.',
          en: 'Balances user experience and backend performance on every project.',
        },
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
        linkedinUrl: 'https://linkedin.com',
        githubUrl: 'https://github.com',
        isVisible: true,
        order: 6,
      },
    ])
    console.log('Seeded 6 team members')
  }

  // Ensure settings doc exists with default WhatsApp number
  let settings = await settingsModel.findOne().exec()
  if (!settings) {
    settings = await settingsModel.create({})
  }
  let settingsChanged = false
  if (!settings.whatsappNumber) {
    settings.whatsappNumber = '966500000000'
    settingsChanged = true
    console.log('Set default whatsappNumber: 966500000000 (change it from admin panel)')
  }
  if (settingsChanged) await settings.save()

  await app.close()
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})

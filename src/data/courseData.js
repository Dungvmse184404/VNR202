import {
  BookOpen,
  Lightbulb,
  CheckCircle,
  Shield,
  Target,
  Users,
  Scale,
  Heart,
  Clock,
  Landmark,
  Gavel,
  AlertTriangle
} from 'lucide-react';

export const modules = [
  {
    id: 'welcome',
    title: 'Giới thiệu',
    description: 'Tổng quan chủ đề và mục tiêu bài thuyết trình',
    status: 'completed'
  },
  {
    id: 'module-1',
    title: 'Định nghĩa & đặc điểm',
    description: 'Tham nhũng là gì, 3 đặc điểm nhận diện',
    status: 'current'
  },
  {
    id: 'module-2',
    title: 'Bối cảnh 1975–2018',
    description: 'Vì sao đặt trong khung công cuộc Đổi mới',
    status: 'current'
  },
  {
    id: 'module-3',
    title: 'Dòng thời gian bước ngoặt',
    description: '7 mốc quan trọng nhất: luật, thể chế và đại án',
    status: 'current'
  },
  {
    id: 'module-4',
    title: 'Nguyên nhân',
    description: '4 nhóm nguyên nhân của tham nhũng',
    status: 'current'
  },
  {
    id: 'module-5',
    title: 'Tác hại',
    description: 'Chính trị, kinh tế và xã hội',
    status: 'current'
  },
  {
    id: 'module-end',
    title: 'Kết luận',
    description: 'Thông điệp và trách nhiệm của mỗi người',
    status: 'current'
  },
  {
    id: 'module-ai',
    title: 'AI Tools & Nguồn tham khảo',
    description: 'Công cụ AI đã dùng và tài liệu tham khảo',
    status: 'current'
  }
];

export const moduleContents = {
  'module-1': {
    category: 'Mục 3.4 · Phần 1',
    title: 'Định nghĩa và đặc điểm của tham nhũng',
    readingTime: 4,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: BookOpen,
        title: 'Định nghĩa pháp lý',
        summary: 'Tham nhũng là hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi.'
      },
      {
        icon: Target,
        title: '3 đặc điểm nhận diện',
        summary: 'Chủ thể có chức vụ quyền hạn, hành vi lợi dụng/lạm dụng, mục đích vụ lợi.'
      },
      {
        icon: Scale,
        title: 'Tham nhũng vs. Tiêu cực',
        summary: 'Tiêu cực là gốc rễ sinh ra tham nhũng; tham nhũng tác động ngược làm trầm trọng thêm tiêu cực.'
      }
    ],
    content: {
      definition:
        'Về mặt pháp lý, tham nhũng là hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi. Theo lời dạy của Chủ tịch Hồ Chí Minh, tham nhũng chính là hành vi "ăn cắp của công làm của tư". Tổng Bí thư Nguyễn Phú Trọng cũng chỉ rõ tham nhũng là "khuyết tật bẩm sinh" của quyền lực.',
      traits: [
        { label: 'Chủ thể', desc: 'Phải là người có chức vụ, quyền hạn (do bầu cử, bổ nhiệm hoặc hợp đồng, gắn với quyền lực nhà nước).' },
        { label: 'Hành vi', desc: 'Lợi dụng hoặc lạm dụng chức vụ, quyền hạn đó như một phương tiện để làm trái pháp luật.' },
        { label: 'Mục đích', desc: 'Động cơ bắt buộc là vì vụ lợi (mưu cầu lợi ích cá nhân, gia đình hoặc nhóm người).' }
      ],
      distinction:
        '"Tiêu cực" có nghĩa rộng hơn. Nguyên nhân cơ bản, trực tiếp của tham nhũng là do suy thoái về tư tưởng chính trị, đạo đức, lối sống (tiêu cực). Tiêu cực là môi trường làm nảy sinh tham nhũng, còn tham nhũng tác động trở lại làm trầm trọng hơn tình trạng tiêu cực. Do đó, chống suy thoái đạo đức, lối sống chính là trị tận gốc của tham nhũng.'
    }
  },

  'module-2': {
    category: 'Mục 3.4 · Phần 2',
    title: 'Bối cảnh: vì sao đặt trong khung 1975–2018?',
    readingTime: 3,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: Clock,
        title: 'Hai chặng đường',
        summary: 'Giai đoạn Đảng lãnh đạo cả nước quá độ lên CNXH chia làm hai chặng, bản lề là Đổi mới 1986.'
      },
      {
        icon: Landmark,
        title: 'Đại hội VI (1986)',
        summary: 'Chuyển từ kinh tế kế hoạch hóa tập trung sang kinh tế thị trường định hướng XHCN.'
      },
      {
        icon: AlertTriangle,
        title: 'Mảnh đất mới cho tham nhũng',
        summary: 'Đấu thầu, đất đai, đầu tư công, cổ phần hóa mở không gian kinh tế mới - và cả tham nhũng quy mô lớn.'
      }
    ],
    content: {
      intro:
        'Giai đoạn Đảng lãnh đạo cả nước quá độ lên chủ nghĩa xã hội (1975–2018) được chia làm hai chặng, với bản lề chính là công cuộc Đổi mới khởi xướng tại Đại hội VI năm 1986. Hiểu rõ bối cảnh này giúp lý giải vì sao tham nhũng chuyển từ quy mô nhỏ sang phức tạp, quy mô lớn hơn theo thời gian.',
      before: {
        title: '1975–1986 · Trước Đổi mới',
        text: 'Kinh tế kế hoạch hóa tập trung, bao cấp. Tham nhũng tồn tại nhưng ở quy mô nhỏ, gắn với cơ chế phân phối, tem phiếu.'
      },
      after: {
        title: '1986 → nay · Đổi mới',
        text: 'Đại hội VI chuyển sang kinh tế thị trường định hướng XHCN. Đấu thầu, đất đai, đầu tư công, cổ phần hóa mở ra không gian kinh tế mới - và cũng là mảnh đất phát sinh các dạng tham nhũng quy mô lớn, phức tạp hơn.'
      }
    }
  },

  'module-3': {
    category: 'Mục 3.4 · Phần 3',
    title: 'Các mốc bước ngoặt và luật ban hành',
    readingTime: 6,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: Landmark,
        title: 'Đại hội VIII (1996)',
        summary: 'Đảng chính thức xác định tham nhũng là một trong những nguy cơ, quốc nạn.'
      },
      {
        icon: Gavel,
        title: 'Luật PCTN 2005 & 2018',
        summary: 'Hai dấu mốc luật hóa quan trọng nhất, cách nhau 13 năm, mở rộng phạm vi điều chỉnh.'
      },
      {
        icon: Shield,
        title: 'Ban Chỉ đạo TW về PCTN (2013)',
        summary: 'Chuyển về trực thuộc Bộ Chính trị, Tổng Bí thư làm Trưởng ban - mở đầu giai đoạn "đốt lò".'
      }
    ],
    content: {
      intro: 'Bấm vào từng mốc để xem chi tiết. Mốc vàng là thay đổi thể chế/luật; mốc đỏ là sự kiện/vụ án bước ngoặt.',
      events: [
        { year: '1986', tag: 'Đại hội VI', type: 'milestone', title: 'Đổi mới kinh tế bắt đầu', body: 'Chuyển từ kinh tế kế hoạch hóa tập trung sang kinh tế thị trường định hướng XHCN. Cơ chế mới mở ra cơ hội phát triển nhưng cũng tạo môi trường phát sinh dạng tham nhũng mới (xin–cho, độc quyền, đầu tư công).' },
        { year: '1996', tag: 'Đại hội VIII', type: 'milestone', title: 'Tham nhũng được xác định là nguy cơ, quốc nạn', body: 'Đảng chính thức nhận diện tham nhũng cùng các tệ nạn xã hội là một trong những nguy cơ đe dọa sự tồn vong của chế độ, đặt nền cho các văn bản luật hóa sau này.' },
        { year: '2005', tag: 'Luật số 55/2005/QH11', type: 'milestone', title: 'Luật Phòng, chống tham nhũng đầu tiên', body: 'Quốc hội ban hành khung pháp lý đầu tiên: định nghĩa tham nhũng, công khai minh bạch, kê khai tài sản, xử lý người vi phạm. Sửa đổi bổ sung năm 2007 và 2012.' },
        { year: '2010–2012', tag: 'Đại án', type: 'event', title: 'Vụ án Vinashin, Vinalines', body: 'Vinashin thua lỗ, thất thoát hàng chục nghìn tỷ đồng; Vinalines lỗ hơn 1.600 tỷ đồng (2009–2010). Hai vụ án phơi bày hạn chế của cơ chế chỉ đạo PCTN đặt dưới Chính phủ, thúc đẩy cải cách thể chế.' },
        { year: '2013', tag: 'Quyết định 162-QĐ/TW', type: 'milestone', title: 'Ban Chỉ đạo PCTN chuyển về trực thuộc Bộ Chính trị', body: "Ban Chỉ đạo PCTN vốn thành lập từ 2006 nhưng đặt dưới Chính phủ, đã bộc lộ hạn chế qua vụ Vinashin, Vinalines. Năm 2013, Ban Chỉ đạo Trung ương về PCTN được chuyển về trực thuộc Bộ Chính trị, do Tổng Bí thư Nguyễn Phú Trọng làm Trưởng ban - mở đầu giai đoạn chống tham nhũng quyết liệt ('đốt lò')." },
        { year: '2016–2018', tag: 'Đại án', type: 'event', title: 'Hàng loạt vụ án lớn: PVN, Trịnh Xuân Thanh, Đinh La Thăng, Mobifone–AVG', body: 'Nhiều cán bộ cấp cao, kể cả Ủy viên Bộ Chính trị, bị kỷ luật và xử lý hình sự - thể hiện nguyên tắc "không có vùng cấm, không có ngoại lệ". Ngày 31/7/2017, đúng giai đoạn cao điểm này, Tổng Bí thư Nguyễn Phú Trọng phát biểu câu nói trở thành biểu tượng của cả chiến dịch: "Cái lò đã nóng lên rồi thì củi tươi vào đây cũng phải cháy. Củi khô, củi vừa vừa cháy trước, rồi cả lò nóng lên, tất cả các cơ quan vào cuộc, có ai đứng ngoài đâu. Và không thể đứng ngoài được."' },
        { year: '2018', tag: 'Luật số 36/2018/QH14', type: 'milestone', title: 'Luật Phòng, chống tham nhũng (sửa đổi toàn diện)', body: 'Gồm 10 chương, 96 điều. Mở rộng phạm vi sang khu vực ngoài nhà nước (doanh nghiệp, tổ chức), bổ sung kiểm soát xung đột lợi ích, mở rộng đối tượng kê khai tài sản, thu nhập.' }
      ]
    }
  },

  'module-4': {
    category: 'Mục 3.4 · Phần 4',
    title: 'Nguyên nhân của tham nhũng',
    readingTime: 4,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: Users,
        title: 'Gốc rễ chủ quan',
        summary: 'Suy thoái đạo đức, chủ nghĩa cá nhân là nguyên nhân sâu xa nhất.'
      },
      {
        icon: Scale,
        title: 'Kẽ hở thể chế',
        summary: 'Pháp luật chồng chéo, cơ chế "xin – cho" tạo điều kiện trục lợi.'
      },
      {
        icon: Shield,
        title: 'Phát hiện & xử lý yếu',
        summary: 'Cơ chế bảo vệ người tố cáo chưa đủ mạnh, xử lý còn nể nang.'
      }
    ],
    content: {
      intro: 'Tham nhũng nảy sinh từ sự cộng hưởng của nhiều nguyên nhân khách quan và chủ quan, được chia thành 4 nhóm chính.',
      causes: [
        {
          label: '4.1 Tư tưởng, đạo đức & công tác cán bộ (gốc rễ, chủ quan)',
          desc: '**Suy thoái đạo đức**, chủ nghĩa cá nhân ích kỷ; **"văn hóa phong bì"** thời hậu bao cấp; nể nang, **"chạy chức chạy quyền"** hình thành các đường dây tham nhũng khép kín, bao che lẫn nhau.',
          hidden: 'Khi bị lôi kéo vào một đường dây, mỗi mắt xích thường trải qua **khuếch tán trách nhiệm** (diffusion of responsibility) kết hợp **vô hiệu hóa đạo đức** (moral disengagement - {{Albert Bandura::Nhà tâm lý học người Mỹ (1925-2021), cha đẻ thuyết Nhận thức xã hội và khái niệm "vô hiệu hóa đạo đức" (moral disengagement).}}): càng nhiều người cùng tham gia, mỗi người càng thấy mình chỉ là "một phần nhỏ", lương tâm ít bị cắn rứt hơn ({{Celia Moore, 2008::Phó giáo sư hành vi tổ chức, London Business School - tác giả nghiên cứu "Moral Disengagement in Processes of Organizational Corruption", Journal of Business Ethics.}}). Người ngoài cuộc biết chuyện nhưng im lặng thường rơi vào **hiệu ứng người ngoài cuộc** (bystander effect - {{Latané & Darley, 1968::Bibb Latané và John Darley, hai nhà tâm lý học xã hội người Mỹ. Sau vụ án Kitty Genovese (New York, 1964, nạn nhân bị tấn công trước nhiều nhân chứng mà không ai can thiệp), hai ông làm thí nghiệm chứng minh: càng nhiều người biết một sự việc, mỗi người càng thấy ít trách nhiệm phải hành động.}}): càng nhiều người biết, mỗi người càng thấy ít trách nhiệm phải lên tiếng. **Biến chất hay tâm lý con người?** Im lặng ban đầu là **tâm lý phổ biến**, gần như ai cũng có thể rơi vào - không phải dấu hiệu người xấu. Ranh giới chuyển sang **biến chất** xuất hiện khi sự im lặng lặp lại có chủ đích, đi kèm lợi ích cá nhân, và người đó **tự biện minh** cho việc không hành động - khi đó tâm lý thông thường mới thật sự trượt thành tha hóa đạo đức.'
        },
        { label: '4.2 Hạn chế trong chính sách, pháp luật', desc: 'Hệ thống pháp luật chưa đầy đủ, chồng chéo, thiếu minh bạch. Chính sách tiền lương chưa đảm bảo đời sống, kết hợp **cơ chế "xin – cho"**, độc quyền tạo **kẽ hở trục lợi**.' },
        { label: '4.3 Hạn chế trong quản lý, điều hành Nhà nước', desc: 'Phân công trách nhiệm giữa tập thể và cá nhân chưa rành mạch (**"cha chung không ai khóc"**); can thiệp hành chính quá sâu vào kinh tế thị trường gây khan hiếm giả tạo.' },
        {
          label: '4.4 Hạn chế trong phát hiện và xử lý tham nhũng',
          desc: 'Cơ chế bảo vệ người tố cáo chưa đủ mạnh khiến nhiều người **sợ trù dập**; xử lý còn nể nang, **"trên nóng dưới lạnh"**, có xu hướng chuyển từ hình sự sang kỷ luật hành chính.',
          hidden: '**"Trên nóng, dưới lạnh"** - cụm từ của Tổng Bí thư Nguyễn Phú Trọng: **Trung ương quyết tâm chính trị rất cao**, nhưng xuống địa phương, cơ sở lại **chậm chuyển biến**, do quan hệ thân quen chằng chịt, giám sát tại chỗ yếu, trách nhiệm người đứng đầu chưa gắn cụ thể. Ví dụ: đại án do Ban Chỉ đạo Trung ương trực tiếp chỉ đạo (Vinashin, PVN, Trịnh Xuân Thanh...) xử lý nhanh, dứt điểm; trong khi tham nhũng vặt ở xã, huyện thường xử lý chậm, có nơi **"chìm xuồng"**.'
        }
      ]
    }
  },

  'module-5': {
    category: 'Mục 3.4 · Phần 5',
    title: 'Tác hại của tham nhũng',
    readingTime: 3,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: Landmark,
        title: 'Chính trị',
        summary: 'Xói mòn niềm tin của nhân dân, đe dọa sự tồn vong của chế độ.'
      },
      {
        icon: Scale,
        title: 'Kinh tế',
        summary: 'Thất thoát ngân sách, tăng 10–25% chi phí giao dịch của doanh nghiệp.'
      },
      {
        icon: Heart,
        title: 'Xã hội',
        summary: 'Băng hoại đạo đức truyền thống, gia tăng bất bình đẳng giàu nghèo.'
      }
    ],
    content: {
      intro: 'Chủ tịch Hồ Chí Minh gọi tham nhũng là "giặc ở trong lòng", "giặc nội xâm". Tác hại của nó thể hiện trên 3 phương diện chính - chọn tab bên dưới để xem chi tiết.',
      tabs: [
        { id: 'chinh-tri', label: 'Chính trị', content: 'Xói mòn bản chất Đảng, Nhà nước; giảm sút nghiêm trọng niềm tin của nhân dân đối với sự lãnh đạo của Đảng. Làm sai lệch các chủ trương tốt đẹp (hỗ trợ người nghèo, đền bù giải phóng mặt bằng); giảm uy tín quốc tế, mất lòng tin của nhà đầu tư và nhà tài trợ nước ngoài.' },
        { id: 'kinh-te', label: 'Kinh tế', content: 'Gây thất thoát tài sản khổng lồ qua đầu tư công, mua sắm tài sản công, trốn thuế, gian lận. Tăng 10–25% chi phí giao dịch của doanh nghiệp, kìm hãm tăng trưởng. Rút ruột công trình (cầu đường, nhà cửa) đe dọa trực tiếp an toàn cộng đồng.' },
        { id: 'xa-hoi', label: 'Xã hội', content: 'Len lỏi vào các lĩnh vực thiêng liêng như giáo dục, y tế, cứu trợ thiên tai, người nghèo. Băng hoại chuẩn mực đạo đức truyền thống, cổ xúy lối sống thực dụng, biến "đút lót", "chạy chọt" thành thói quen phổ biến. Khoét sâu khoảng cách giàu nghèo, tiềm ẩn nguy cơ xung đột, bất ổn xã hội.' }
      ]
    }
  },

  'module-end': {
    category: 'Kết luận',
    title: 'Giặc nội xâm - và trách nhiệm của mỗi người',
    readingTime: 2,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: Lightbulb,
        title: 'Callback',
        summary: 'Quay lại đúng câu mở đầu: tham nhũng là kẻ thù không mang gươm giáo.'
      },
      {
        icon: CheckCircle,
        title: 'Nguyên tắc xuyên suốt',
        summary: '"Không dừng, không nghỉ - không vùng cấm, không ngoại lệ".'
      },
      {
        icon: Users,
        title: 'Trách nhiệm cá nhân',
        summary: 'Liêm chính bắt đầu từ những lựa chọn nhỏ nhất của mỗi sinh viên, mỗi công dân.'
      }
    ],
    content: {
      quote: 'Tham nhũng là giặc nội xâm',
      cite: 'Hồ Chí Minh',
      text: 'Không mang gươm giáo, nhưng đủ sức bào mòn niềm tin và sự tồn vong của một chế độ từ bên trong. Suốt hành trình từ Đổi mới 1986 đến Luật PCTN 2018, Đảng đã từng bước siết chặt thể chế - nhưng cuộc chiến ấy chỉ thực sự hiệu quả khi mỗi cán bộ, đảng viên, và mỗi công dân, kể cả sinh viên hôm nay, giữ được sự liêm chính trong từng lựa chọn nhỏ nhất.',
      principle: 'Không dừng, không nghỉ - không vùng cấm, không ngoại lệ'
    }
  },

  'module-ai': {
    category: 'Phụ lục',
    title: 'AI Tools & Nguồn tham khảo',
    readingTime: 3,
    lastUpdated: '18/07/2026',
    heroImage: null,
    heroAlt: null,
    takeaways: [
      {
        icon: BookOpen,
        title: 'Công cụ AI',
        summary: 'Gemini research bài báo, NotebookLM tóm tắt tài liệu, Claude lên plan và code trang.'
      },
      {
        icon: CheckCircle,
        title: 'Tài liệu gốc',
        summary: 'Giáo trình ĐCSVN 2021, sách của Tổng Bí thư Nguyễn Phú Trọng, tài liệu giảng dạy PCTN.'
      },
      {
        icon: Shield,
        title: 'Cam kết',
        summary: 'AI chỉ hỗ trợ tổng hợp, không thay thế việc đọc và kiểm chứng của người thực hiện.'
      }
    ],
    content: {
      introduction:
        'Trang này được xây dựng với sự hỗ trợ của AI, nhằm rút ngắn thời gian tổng hợp và trình bày nội dung - nội dung học thuật vẫn dựa trên giáo trình và tài liệu chính thống.',
      tools: [
        {
          name: 'Gemini',
          description: 'Research và tổng hợp thông tin từ các bài báo, bài viết liên quan đến chủ đề tham nhũng và công cuộc Đổi mới.',
          promptLink: null
        },
        {
          name: 'NotebookLM',
          description: 'Tóm tắt tài liệu (giáo trình ĐCSVN, sách của Tổng Bí thư, tài liệu giảng dạy PCTN) trước khi đưa vào nội dung raw.',
          promptLink: null
        },
        {
          name: 'Claude (Anthropic) - Cowork',
          description: 'Lên plan cấu trúc bài, code toàn bộ trang React, truy xuất nội dung raw trong Notion, tìm kiếm web để xác minh mốc thời gian/luật.',
          promptLink: null
        },
        {
          name: 'Notion',
          description: 'Soạn thảo và lưu trữ nội dung raw ban đầu (định nghĩa, nguyên nhân, tác hại) trước khi đưa vào trang.',
          promptLink: null
        }
      ],
      references: [
        { title: 'Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2021)', link: '/documents/giao-trinh-dcsvn-2021.pdf' },
        { title: 'Kiên quyết, kiên trì đấu tranh phòng, chống tham nhũng, tiêu cực - Nguyễn Phú Trọng', link: '/documents/nguyen-phu-trong-kien-quyet-kien-tri-pctn.pdf' },
        { title: 'Luật Phòng, chống tham nhũng 2018 (36/2018/QH14)', link: 'https://vi.wikipedia.org/wiki/Lu%E1%BA%ADt_Ph%C3%B2ng,_ch%E1%BB%91ng_tham_nh%C5%A9ng_2018' },
        { title: 'Đại án Vinalines và quyết tâm chống tham nhũng của Đảng, Nhà nước', link: 'https://baochinhphu.vn/dai-an-vinalines-va-quyet-tam-chong-tham-nhung-cua-dang-nha-nuoc-102157508.htm' },
        { title: 'Celia Moore (2008) - Moral Disengagement in Processes of Organizational Corruption, Journal of Business Ethics 80(1)', link: 'https://link.springer.com/article/10.1007/s10551-007-9447-8' },
        { title: 'Diffusion of Responsibility (khuếch tán trách nhiệm) - Wikipedia', link: 'https://en.wikipedia.org/wiki/Diffusion_of_responsibility' },
        { title: 'Bystander Effect (hiệu ứng người ngoài cuộc) - Wikipedia', link: 'https://en.wikipedia.org/wiki/Bystander_effect' }
      ],
      teamCommitment:
        'AI được sử dụng hoàn toàn cho mục đích hỗ trợ, tham khảo và tổng hợp dữ liệu nhằm nâng cao chất lượng nội dung học tập, không dùng để vi phạm bản quyền hoặc quyền sở hữu trí tuệ của bất kỳ bên thứ ba nào. Ba tài liệu gốc (PDF) được đặt cùng thư mục dự án để tiện đối chiếu.'
    }
  }
};

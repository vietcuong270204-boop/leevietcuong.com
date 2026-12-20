(() => {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = 'Đã sao chép';
        setTimeout(() => {
          copyBtn.textContent = 'Sao chép';
        }, 2000);
      } catch {
        copyBtn.textContent = value;
      }
    });
  }

  // Modal content for Works & Insights
  const worksData = [
    {
      tag: 'DỰ ÁN MINH HOẠ 01',
      title: 'Hồ sơ số Chuyên gia Tư vấn',
      html: `
        <p><strong>Bài toán:</strong> Chuyên gia tư vấn có năng lực thực chiến nhưng toàn bộ uy tín chỉ nằm rải rác trên Facebook cá nhân, khó gửi một đường link chỉn chu cho đối tác doanh nghiệp.</p>
        <p><strong>Cách tiếp cận:</strong> Gom toàn bộ chân dung, triết lý làm việc, 3 dự án điển hình và kênh đặt lịch vào một trang dark mode tối giản, đọc xong trong 2 phút là nắm trọn vị thế.</p>
        <ul>
          <li>Tốc độ tải dưới 1 giây trên di động và máy tính.</li>
          <li>Không dùng pop-up hay biểu mẫu thúc ép, giữ cảm giác tôn trọng người đọc.</li>
          <li>Cấu trúc dễ mở rộng thêm bài viết chuyên môn theo thời gian.</li>
        </ul>
      `
    },
    {
      tag: 'DỰ ÁN MINH HOẠ 02',
      title: 'Không gian Thương hiệu Chọn lọc',
      html: `
        <p><strong>Bài toán:</strong> Sản phẩm có mức giá cao cần một không gian trình bày tương xứng với chất lượng thật, tránh cảm giác giống trang bán hàng đại trà.</p>
        <p><strong>Cách tiếp cận:</strong> Sử dụng bố cục biên tập như tạp chí, khoảng thở rộng, ảnh lớn sắc nét và câu chuyện xuất xứ đặt trước lời mời tư vấn riêng.</p>
        <ul>
          <li>Nhấn mạnh chất liệu, quy trình và dấu ấn người sáng lập.</li>
          <li>Lọc tự nhiên nhóm khách hàng thực sự quan tâm và trân trọng giá trị.</li>
        </ul>
      `
    },
    {
      tag: 'DỰ ÁN MINH HOẠ 03',
      title: 'Tư gia số & Nhật ký Founder',
      html: `
        <p><strong>Bài toán:</strong> Người sáng lập không có thời gian đăng bài mạng xã hội mỗi ngày nhưng vẫn muốn duy trì hiện diện uy tín lâu dài.</p>
        <p><strong>Cách tiếp cận:</strong> Xây dựng thư viện ghi chép ngắn tinh lọc ngay trên tên miền riêng, để mỗi bài viết chất lượng đều có thể được đọc lại nhiều năm sau.</p>
        <ul>
          <li>Tối ưu trải nghiệm đọc dài trên nền tối dịu mắt.</li>
          <li>Đóng vai trò danh thiếp số gửi cho đối tác trước mỗi buổi gặp.</li>
        </ul>
      `
    }
  ];

  const articlesData = [
    {
      tag: 'GÓC NHÌN 01',
      title: 'Vì sao người bán sản phẩm giá trị cao cần một website cá nhân tối giản?',
      html: `
        <p>Khi giá trị đơn hàng càng lớn, khách hàng càng mua con người trước khi mua sản phẩm. Họ muốn biết bạn nghĩ gì, bạn đã làm được gì và tiêu chuẩn của bạn nằm ở đâu.</p>
        <p>Mạng xã hội phù hợp để tạo độ phủ, nhưng lại quá ồn ào để tạo chiều sâu. Một website cá nhân tinh gọn giống như phòng tiếp khách riêng: yên tĩnh, ngăn nắp và để lại ấn tượng rất rõ về đẳng cấp của chủ nhân.</p>
      `
    },
    {
      tag: 'GÓC NHÌN 02',
      title: 'Bố cục của sự tin cậy: ít chi tiết hơn, rõ trọng tâm hơn',
      html: `
        <p>Nhiều trang cá nhân mắc lỗi cố gắng kể tất cả mọi thứ ngay ở màn hình đầu tiên. Kết quả là người xem bị ngợp và rời đi chỉ sau vài giây.</p>
        <p>Một cấu trúc hiệu quả chỉ cần trả lời 4 câu hỏi theo đúng trình tự tự nhiên: Bạn là ai, bạn tin vào điều gì, bạn đã làm ra những dấu ấn nào, và nếu phù hợp thì liên hệ với bạn bằng cách nào.</p>
      `
    },
    {
      tag: 'GÓC NHÌN 03',
      title: 'Duy trì thương hiệu cá nhân trên môi trường số mà không cần xuất hiện mỗi ngày',
      html: `
        <p>Không phải ai cũng phù hợp với nhịp điệu quay video hay đăng bài liên tục. Thay vì chạy theo thuật toán, bạn có thể chắt lọc vài quan điểm cốt lõi và dự án tâm đắc đặt trên tên miền riêng.</p>
        <p>Khi làm đủ sâu, chỉ một đường link gửi đi đúng lúc đã đủ thay cho hàng chục lần tự giới thiệu.</p>
      `
    }
  ];

  const modal = document.getElementById('detailModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function openModal(item) {
    if (!modal || !item) return;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = item.html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-work').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-work'));
      openModal(worksData[idx]);
    });
  });

  document.querySelectorAll('.open-article').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-article'));
      openModal(articlesData[idx]);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Contact form -> open prefilled email cleanly
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const contact = document.getElementById('senderContact').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const subject = encodeURIComponent(`[leevietcuong.com] Lời nhắn từ ${name}`);
      const body = encodeURIComponent(
        `Họ tên: ${name}\nLiên hệ: ${contact}\n\nNội dung:\n${message}`
      );
      window.location.href = `mailto:vietcuong270204@gmail.com?subject=${subject}&body=${body}`;
      if (formStatus) {
        formStatus.textContent = 'Đã mở ứng dụng gửi email với nội dung anh chị vừa nhập.';
      }
    });
  }
})();

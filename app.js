(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      document.body.removeChild(ta);
    }
    return ok;
  }

  // Inline phone/fax copy buttons
  document.querySelectorAll('.copy-inline-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const original = btn.textContent;
      try {
        await copyText(value);
        btn.textContent = '복사 완료';
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = value;
      }
    });
  });

  // Scope quick-select buttons
  const serviceSelect = document.getElementById('service');
  document.querySelectorAll('.scope-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetService = btn.getAttribute('data-service');
      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
    });
  });

  // Inquiry builder form (copy-to-clipboard + preview, no mailto)
  const form = document.getElementById('inquiryForm');
  const feedback = document.getElementById('copyFeedback');
  const preview = document.getElementById('inquiryPreview');
  const previewText = document.getElementById('inquiryPreviewText');

  if (form && feedback && preview && previewText) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const company = document.getElementById('company').value.trim();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      if (!company || !name || !phone) {
        feedback.textContent = '기업/기관명, 담당자 성함, 회신 연락처를 입력해 주세요.';
        feedback.classList.add('is-error');
        feedback.hidden = false;
        return;
      }

      const formatted = [
        '[팀쿼러마스터 프로젝트·교육 문의]',
        `- 기업/기관명: ${company}`,
        `- 담당자: ${name}`,
        `- 회신 연락처: ${phone}`,
        `- 관심 사업 영역: ${service}`,
        `- 문의 내용: ${message || '세부 상담 희망'}`,
        '',
        '※ 전화 상담: 010-8388-0848 / 팩스: 0504-004-0848'
      ].join('\n');

      previewText.textContent = formatted;
      preview.hidden = false;
      feedback.classList.remove('is-error');

      try {
        await copyText(formatted);
        feedback.textContent = '문의 내용이 클립보드에 복사되었습니다. 문자(010-8388-0848) 또는 팩스(0504-004-0848)로 바로 전달해 주세요.';
      } catch {
        feedback.textContent = '아래 요약 내용을 직접 선택해 복사하신 뒤 전화(010-8388-0848) 또는 팩스(0504-004-0848)로 문의해 주세요.';
      }
      feedback.hidden = false;
    });
  }
})();

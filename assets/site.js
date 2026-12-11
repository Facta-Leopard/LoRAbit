/* LoRAbit 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'lorabit',
  name: 'LoRAbit',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어'], ['de', 'Deutsch'], ['fr', 'Français'], ['ja', '日本語'], ['es', 'Español']],
  logo: { light: 'assets/img/icon.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { 'en': 'Support', 'ko': '지원', 'de': 'Support', 'fr': 'Assistance', 'ja': 'サポート', 'es': 'Soporte' } },
    { k: 'privacy', href: 'privacy.html', label: { 'en': 'Privacy', 'ko': '개인정보 처리방침', 'de': 'Datenschutz', 'fr': 'Confidentialité', 'ja': 'プライバシー', 'es': 'Privacidad' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/lorabit/id6763971665', label: { 'en': 'App Store', 'ko': 'App Store', 'de': 'App Store', 'fr': 'App Store', 'ja': 'App Store', 'es': 'App Store' } },
  titles: {
    home: { 'en': 'LoRAbit', 'ko': 'LoRAbit', 'de': 'LoRAbit', 'fr': 'LoRAbit', 'ja': 'LoRAbit', 'es': 'LoRAbit' },
    support: { 'en': 'LoRAbit Support', 'ko': 'LoRAbit 지원', 'de': 'LoRAbit Support', 'fr': 'LoRAbit Assistance', 'ja': 'LoRAbit サポート', 'es': 'LoRAbit Soporte' },
    privacy: { 'en': 'LoRAbit Privacy Policy', 'ko': 'LoRAbit 개인정보 처리방침', 'de': 'LoRAbit Datenschutzerklärung', 'fr': 'LoRAbit Politique de confidentialité', 'ja': 'LoRAbit プライバシーポリシー', 'es': 'LoRAbit Política de privacidad' }
  },
  descriptions: {
    home: { 'en': 'Manage dataset preparation, MLX LoRA training, and result export locally.', 'ko': '데이터 준비부터 MLX LoRA 학습과 결과 내보내기까지 로컬에서 관리합니다.', 'de': 'Verwaltet Datenvorbereitung, MLX-LoRA-Training und den Export der Ergebnisse lokal.', 'fr': 'Gère localement la préparation des données, l’entraînement LoRA avec MLX et l’exportation des résultats.', 'ja': 'データ準備からMLXによるLoRA学習、結果の書き出しまでをローカルで管理します。', 'es': 'Gestiona localmente la preparación de datos, el entrenamiento LoRA con MLX y la exportación de resultados.' }
  },
  foot: {
    links: [
      { href: 'index.html', label: { 'en': 'Home', 'ko': '홈', 'de': 'Start', 'fr': 'Accueil', 'ja': 'ホーム', 'es': 'Inicio' } },
      { href: 'support.html', label: { 'en': 'Support', 'ko': '지원', 'de': 'Support', 'fr': 'Assistance', 'ja': 'サポート', 'es': 'Soporte' } },
      { href: 'privacy.html', label: { 'en': 'Privacy Policy', 'ko': '개인정보 처리방침', 'de': 'Datenschutzerklärung', 'fr': 'Politique de confidentialité', 'ja': 'プライバシーポリシー', 'es': 'Política de privacidad' } },
      { href: 'mailto:shteosis@gmail.com', label: { 'en': 'Contact', 'ko': '문의', 'de': 'Kontakt', 'fr': 'Contact', 'ja': 'お問い合わせ', 'es': 'Contacto' } },
      { href: 'https://github.com/Facta-Leopard/LoRAbit', label: { 'en': 'GitHub', 'ko': 'GitHub', 'de': 'GitHub', 'fr': 'GitHub', 'ja': 'GitHub', 'es': 'GitHub' } }
    ],
    notes: [{ 'en': 'Apple, the Apple logo, Mac, macOS, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.', 'ko': 'Apple, Apple 로고, Mac, macOS, App Store는 미국 및 기타 국가에 등록된 Apple Inc.의 상표입니다.', 'de': 'Apple, das Apple Logo, Mac, macOS und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.', 'fr': 'Apple, le logo Apple, Mac, macOS et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.', 'ja': 'Apple、Apple のロゴ、Mac、macOS、App Store は、米国およびその他の国で登録された Apple Inc. の商標です。', 'es': 'Apple, el logotipo de Apple, Mac, macOS y App Store son marcas comerciales de Apple Inc., registradas en EE. UU. y otros países.' }],
    copy: '© 2026 Facta-Leopard'
  }
};

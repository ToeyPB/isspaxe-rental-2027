/**
 * ============================================================================
 * การตั้งค่าระบบฝั่งหน้าเว็บ (แก้แค่ไฟล์นี้ไฟล์เดียว!)
 * ============================================================================
 */
window.RENTAL_CONFIG = {
  // 1. ชื่อร้านที่แสดงบนหัวหน้าเว็บและ Flex Message
  SHOP_NAME: 'ISSPAXE',

  // 2. LIFF ID จาก LINE Developers Console (เช่น '2001234567-AbCdEfGh')
  LIFF_ID: '2012836456-x9dsuVdZ',

  // 3. Web App URL ที่ได้จากการ Deploy Google Apps Script (ลงท้ายด้วย /exec)
  GAS_API_URL: 'https://script.google.com/macros/s/AKfycbxr98ygpb0iZQ3ia-wDJhODeYxP_uO9B-zQBbXuVOl8gq3H5LmN7XSThC6QH365bsVPgA/exec',

  // 4. แสดงรหัสเครื่องเช่น "Vivo X300 Pro (Vivo14)" ให้ลูกค้าเห็นบน Flex Message หรือไม่
  //    - true  = แสดงทั้งชื่อรุ่นและรหัสเครื่อง
  //    - false = แสดงเฉพาะชื่อรุ่น เช่น "Vivo X300 Pro" (รหัสเครื่องดูในชีทอย่างเดียว)
  SHOW_DEVICE_CODE_TO_CUSTOMER: true,

  // 5. โทนสีหลักของ Flex Message (#0F2842 / ดำ / ขาว — ไม่มีสีเขียว)
  THEME: {
    HEADER_BG: '#0F2842',
    ACCENT_BADGE: '#CBD5E1',
    PRIMARY_COLOR: '#0F2842',
    LENS_BG: '#0F2842',
    LENS_TEXT: '#FFFFFF'
  }
};

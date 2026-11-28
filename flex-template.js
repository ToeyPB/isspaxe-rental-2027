/**
 * ============================================================================
 * Dynamic LINE Flex Message Builder
 * สร้างการ์ด Flex Message อัตโนมัติตามข้อมูลการจอง (รองรับเคสมี/ไม่มี Lens 200mm)
 * ============================================================================
 */
(function () {
  /**
   * แปลงวันที่ 'YYYY-MM-DD' เป็นรูปแบบไทยสั้น เช่น '3/12/70' (พ.ศ. 2 หลัก)
   */
  function formatThaiDateShort(isoDate) {
    if (!isoDate) return '-';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const yearBE = (Number(parts[0]) + 543) % 100;
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    return `${day}/${month}/${String(yearBE).padStart(2, '0')}`;
  }

  function formatDateRange(startDate, endDate) {
    if (!endDate || endDate === startDate) {
      return formatThaiDateShort(startDate);
    }
    return `${formatThaiDateShort(startDate)} - ${formatThaiDateShort(endDate)}`;
  }

  function makeInfoRow(label, value, boldValue) {
    return {
      type: 'box',
      layout: 'horizontal',
      contents: [
        {
          type: 'text',
          text: label,
          size: 'sm',
          color: '#64748B',
          flex: 2
        },
        {
          type: 'text',
          text: String(value || '-'),
          size: 'sm',
          weight: boldValue ? 'bold' : 'regular',
          color: '#0F172A',
          align: 'end',
          wrap: true,
          flex: 3
        }
      ]
    };
  }

  /**
   * สร้าง Flex Message Object พร้อมส่งเข้า liff.sendMessages([flexMsg])
   */
  function buildBookingFlexMessage(booking, options) {
    const cfg = window.RENTAL_CONFIG || {};
    const theme = cfg.THEME || {};
    const showCode =
      options && typeof options.showDeviceCode === 'boolean'
        ? options.showDeviceCode
        : cfg.SHOW_DEVICE_CODE_TO_CUSTOMER !== false;

    const shopName = (options && options.shopName) || cfg.SHOP_NAME || 'Phone Rental 2027';
    const hasDeviceCode = Boolean(booking.device_code);
    const deviceLabel = showCode && hasDeviceCode
      ? `${booking.model_name} (${booking.device_code})`
      : booking.model_name;

    const isPending = booking.status === 'PENDING';
    const headerBadgeText = isPending
      ? `BOOKING REQUEST • รอแอดมินยืนยัน`
      : `BOOKING CONFIRMED • ${shopName}`;
    const headerBadgeColor = isPending ? '#FBBF24' : (theme.ACCENT_BADGE || '#34D399');
    const headerTitle = isPending ? 'ส่งข้อมูลการจองเรียบร้อย' : 'ยืนยันการจองเช่าโทรศัพท์';

    const deviceBoxContents = [
      {
        type: 'text',
        text: 'เครื่องที่จอง',
        size: 'xs',
        color: '#64748B'
      },
      {
        type: 'text',
        text: deviceLabel,
        size: 'lg',
        weight: 'bold',
        color: '#0F172A',
        margin: 'xs',
        wrap: true
      }
    ];

    // แสดงป้าย + Lens 200mm เฉพาะออเดอร์ที่จองเลนส์
    if (booking.with_lens_200mm) {
      deviceBoxContents.push({
        type: 'box',
        layout: 'horizontal',
        margin: 'sm',
        contents: [
          {
            type: 'box',
            layout: 'vertical',
            backgroundColor: theme.LENS_BG || '#EEF2FF',
            cornerRadius: '6px',
            paddingAll: '6px',
            flex: 0,
            contents: [
              {
                type: 'text',
                text: '+ Lens 200mm',
                size: 'xs',
                weight: 'bold',
                color: theme.LENS_TEXT || '#4338CA'
              }
            ]
          },
          { type: 'filler' }
        ]
      });
    }

    const rentalDateDisplay = formatDateRange(booking.start_date, booking.end_date);
    const twitterDisplay = booking.twitter_handle
      ? booking.twitter_handle.startsWith('@')
        ? booking.twitter_handle
        : '@' + booking.twitter_handle
      : '-';

    const noteText = isPending
      ? '* แอดมินได้รับข้อมูลแล้ว รอแอดมินตรวจเช็กและยืนยันคิวพร้อมยอดราคาในแชทนี้ครับ'
      : booking.with_lens_200mm
        ? '* กรุณาตรวจสอบข้อมูลให้ถูกต้อง และตรวจเช็กตัวเครื่องพร้อมชุด Lens 200mm ร่วมกันในวันรับเครื่อง'
        : '* กรุณาตรวจสอบข้อมูลให้ถูกต้อง หากต้องการแก้ไขสามารถแจ้งแอดมินได้ทันที';

    const bubble = {
      type: 'bubble',
      size: 'mega',
      header: {
        type: 'box',
        layout: 'vertical',
        backgroundColor: theme.HEADER_BG || '#111827',
        paddingAll: '20px',
        contents: [
          {
            type: 'text',
            text: headerBadgeText,
            color: headerBadgeColor,
            size: 'xs',
            weight: 'bold',
            wrap: true
          },
          {
            type: 'text',
            text: headerTitle,
            color: '#FFFFFF',
            size: 'xl',
            weight: 'bold',
            margin: 'sm'
          },
          {
            type: 'text',
            text: `เลขที่คิว #${booking.booking_id}`,
            color: '#9CA3AF',
            size: 'sm',
            margin: 'xs'
          }
        ]
      },
      body: {
        type: 'box',
        layout: 'vertical',
        paddingAll: '20px',
        spacing: 'md',
        contents: [
          {
            type: 'box',
            layout: 'vertical',
            backgroundColor: '#F8FAFC',
            cornerRadius: '12px',
            paddingAll: '14px',
            contents: deviceBoxContents
          },
          {
            type: 'box',
            layout: 'vertical',
            spacing: 'sm',
            margin: 'md',
            contents: [
              {
                type: 'text',
                text: 'รายละเอียดงาน',
                size: 'xs',
                weight: 'bold',
                color: theme.PRIMARY_COLOR || '#4338CA'
              },
              makeInfoRow('วันที่เช่า', rentalDateDisplay, true),
              makeInfoRow('ชื่องาน', booking.event_name, false),
              makeInfoRow('สถานที่', booking.venue, false),
              makeInfoRow('โซน / ที่นั่ง', booking.seat_zone, true)
            ]
          },
          {
            type: 'separator',
            margin: 'lg',
            color: '#E2E8F0'
          },
          {
            type: 'box',
            layout: 'vertical',
            spacing: 'sm',
            margin: 'md',
            contents: [
              {
                type: 'text',
                text: 'ข้อมูลผู้เช่า',
                size: 'xs',
                weight: 'bold',
                color: theme.PRIMARY_COLOR || '#4338CA'
              },
              makeInfoRow('ชื่อ-นามสกุล', booking.full_name, false),
              makeInfoRow('ชื่อเล่น', booking.nickname, false),
              makeInfoRow('เบอร์โทร', booking.phone, false),
              makeInfoRow('แอคทวิต', twitterDisplay, false),
              makeInfoRow('ID Line', booking.line_id, false)
            ]
          },
          {
            type: 'text',
            text: noteText,
            size: 'xxs',
            color: '#94A3B8',
            wrap: true,
            margin: 'md'
          }
        ]
      },
      footer: {
        type: 'box',
        layout: 'vertical',
        spacing: 'sm',
        paddingAll: '16px',
        contents: [
          {
            type: 'button',
            style: 'primary',
            color: theme.HEADER_BG || '#111827',
            height: 'sm',
            action: {
              type: 'message',
              label: 'ยืนยันข้อมูลถูกต้อง',
              text: `ยืนยันข้อมูลการจอง #${booking.booking_id} ถูกต้องค่ะ/ครับ`
            }
          },
          {
            type: 'button',
            style: 'secondary',
            height: 'sm',
            action: {
              type: 'message',
              label: 'แจ้งแก้ไขข้อมูล',
              text: `ขอแก้ไขข้อมูลการจอง #${booking.booking_id}`
            }
          }
        ]
      },
      styles: {
        footer: {
          separator: true
        }
      }
    };

    return {
      type: 'flex',
      altText: `ยืนยันการจอง ${deviceLabel}${booking.with_lens_200mm ? ' + Lens 200mm' : ''} วันที่ ${rentalDateDisplay} (#${booking.booking_id})`,
      contents: bubble
    };
  }

  window.FlexTemplate = {
    formatThaiDateShort,
    formatDateRange,
    buildBookingFlexMessage
  };
})();

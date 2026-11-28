/**
 * ============================================================================
 * Dynamic LINE Flex Message Builder
 * โทนสี: #0F2842 / ดำ / ขาว (ไม่มีสีเขียว)
 * รองรับทั้งเคสมีและไม่มี Lens 200mm
 * ============================================================================
 */
(function () {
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
          color: '#0A0A0A',
          align: 'end',
          wrap: true,
          flex: 3
        }
      ]
    };
  }

  function buildBookingFlexMessage(booking, options) {
    const cfg = window.RENTAL_CONFIG || {};
    const theme = cfg.THEME || {};
    const showCode =
      options && typeof options.showDeviceCode === 'boolean'
        ? options.showDeviceCode
        : cfg.SHOW_DEVICE_CODE_TO_CUSTOMER !== false;

    const shopName = (options && options.shopName) || cfg.SHOP_NAME || 'ISSPAXE';
    const hasDeviceCode = Boolean(booking.device_code);
    const deviceLabel = showCode && hasDeviceCode
      ? `${booking.model_name} (${booking.device_code})`
      : booking.model_name;

    const isPending = booking.status === 'PENDING';
    const headerBadgeText = isPending
      ? `${shopName} • รอแอดมินยืนยันคิว`
      : `${shopName} • BOOKING CONFIRMED`;
    const headerBadgeColor = theme.ACCENT_BADGE || '#CBD5E1';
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
        color: '#0A0A0A',
        margin: 'xs',
        wrap: true
      }
    ];

    if (booking.with_lens_200mm) {
      deviceBoxContents.push({
        type: 'box',
        layout: 'horizontal',
        margin: 'sm',
        contents: [
          {
            type: 'box',
            layout: 'vertical',
            backgroundColor: theme.LENS_BG || '#0F2842',
            cornerRadius: '6px',
            paddingAll: '6px',
            flex: 0,
            contents: [
              {
                type: 'text',
                text: '+ Lens 200mm',
                size: 'xs',
                weight: 'bold',
                color: theme.LENS_TEXT || '#FFFFFF'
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
        backgroundColor: theme.HEADER_BG || '#0F2842',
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
            color: '#CBD5E1',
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
            backgroundColor: '#F4F6F9',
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
                color: theme.PRIMARY_COLOR || '#0F2842'
              },
              makeInfoRow('วันที่เช่า', rentalDateDisplay, true),
              makeInfoRow('ชื่องาน', booking.event_name, false),
              makeInfoRow('สถานที่จัดงาน', booking.venue, false),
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
                color: theme.PRIMARY_COLOR || '#0F2842'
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
            color: '#64748B',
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
            color: theme.HEADER_BG || '#0F2842',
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

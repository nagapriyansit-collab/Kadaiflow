import React from 'react';
import type { Bill, BusinessSettings } from '../types';
import { formatCurrency, formatDateTime } from '../storage';

interface ThermalReceiptCardProps {
  bill: Bill;
  settings: BusinessSettings;
}

export const ThermalReceiptCard: React.FC<ThermalReceiptCardProps> = ({
  bill,
  settings,
}) => {
  return (
    <div
      id="thermal-receipt-print-area"
      style={{
        width: settings.thermal80mm ? '302px' : '100%',
        maxWidth: '100%',
        margin: '0 auto',
        backgroundColor: '#FFFFFF',
        color: '#18181B',
        padding: '18px 16px',
        borderRadius: '10px',
        border: '1px dashed #CBD5E1',
        fontFamily: "'Inter', system-ui, sans-serif",
        boxSizing: 'border-box',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        {settings.showLogoOnReceipt && settings.logoDataUrl && (
          <img
            src={settings.logoDataUrl}
            alt={settings.businessName}
            style={{
              width: '52px',
              height: '52px',
              objectFit: 'contain',
              margin: '0 auto 8px',
              display: 'block',
              borderRadius: '6px',
            }}
          />
        )}
        <div
          className="font-heading"
          style={{
            fontSize: '18px',
            fontWeight: 800,
            color: '#18181B',
            lineHeight: 1.25,
          }}
        >
          {settings.businessName || 'KadaiFlow Kitchen'}
        </div>
        {settings.address && (
          <div
            style={{
              fontSize: '12px',
              color: '#52525B',
              marginTop: '4px',
              lineHeight: 1.4,
            }}
          >
            {settings.address}
          </div>
        )}
        {settings.phone && (
          <div
            className="tabular-nums"
            style={{ fontSize: '12px', color: '#52525B', marginTop: '2px' }}
          >
            Ph: {settings.phone}
          </div>
        )}
      </div>

      <div
        style={{
          borderTop: '1px dashed #A1A1AA',
          borderBottom: '1px dashed #A1A1AA',
          padding: '8px 0',
          marginBottom: '10px',
          fontSize: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '3px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: '#52525B' }}>Bill No:</span>
          <strong className="tabular-nums">{bill.billNumber}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: '#52525B' }}>Date:</span>
          <span className="tabular-nums">{formatDateTime(bill.createdAt)}</span>
        </div>
        {bill.customerName && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#52525B' }}>Customer:</span>
            <span>
              {bill.customerName}
              {bill.customerPhone ? ` (${bill.customerPhone})` : ''}
            </span>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '12px',
          fontWeight: 700,
          color: '#18181B',
          paddingBottom: '6px',
          borderBottom: '1px solid #E4E4E7',
        }}
      >
        <span>Item</span>
        <span>Amount</span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '8px 0',
          borderBottom: '1px dashed #A1A1AA',
        }}
      >
        {bill.items.map((item) => (
          <div
            key={item.productId}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '8px',
              fontSize: '13px',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 600, color: '#18181B' }}>
                {item.name}
              </div>
              <div
                className="tabular-nums"
                style={{ fontSize: '12px', color: '#52525B' }}
              >
                {item.qty} x {formatCurrency(item.unitPrice)}
              </div>
            </div>
            <div
              className="tabular-nums"
              style={{ fontWeight: 700, whiteSpace: 'nowrap' }}
            >
              {formatCurrency(item.lineTotal)}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '10px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: '#52525B',
          }}
        >
          <span>Subtotal</span>
          <span className="tabular-nums">{formatCurrency(bill.subtotal)}</span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '18px',
            fontWeight: 800,
            color: '#18181B',
            marginTop: '4px',
          }}
        >
          <span>Grand Total</span>
          <span className="tabular-nums">
            {formatCurrency(bill.grandTotal)}
          </span>
        </div>
      </div>

      {settings.receiptFooter && (
        <div
          style={{
            textAlign: 'center',
            fontSize: '12px',
            color: '#52525B',
            borderTop: '1px dashed #A1A1AA',
            paddingTop: '10px',
            marginTop: '4px',
          }}
        >
          {settings.receiptFooter}
        </div>
      )}
    </div>
  );
};

interface ReceiptPreviewModalProps {
  bill: Bill | null;
  settings: BusinessSettings;
  onClose: () => void;
  title?: string;
}

export const ReceiptPreviewModal: React.FC<ReceiptPreviewModalProps> = ({
  bill,
  settings,
  onClose,
  title = '80mm Thermal Receipt Preview',
}) => {
  if (!bill) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(24, 24, 27, 0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '14px',
          width: '100%',
          maxWidth: '420px',
          maxHeight: '90dvh',
          overflowY: 'auto',
          padding: '20px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <h3
            className="font-heading"
            style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: 700,
              color: '#18181B',
            }}
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            style={{
              backgroundColor: '#F4F4F5',
              color: '#18181B',
              border: 'none',
              borderRadius: '8px',
              padding: '6px 12px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Close
          </button>
        </div>

        <ThermalReceiptCard bill={bill} settings={settings} />

        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginTop: '16px',
          }}
        >
          <button
            type="button"
            onClick={handlePrint}
            style={{
              flex: 1,
              backgroundColor: '#10B981',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '12px 16px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
};

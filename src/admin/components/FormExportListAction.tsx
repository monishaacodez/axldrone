import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@strapi/design-system';
import { Download } from '@strapi/icons';
import { downloadFormExportCsv } from '../utils/downloadFormExportCsv';

const EXPORT_BY_MODEL: Record<string, { path: string; filename: string }> = {
  'api::contact-inquiry.contact-inquiry': {
    path: '/form-export/contact-inquiries',
    filename: 'contact-inquiries.csv',
  },
  'api::career-application.career-application': {
    path: '/form-export/career-applications',
    filename: 'career-applications.csv',
  },
  'api::support-download-inquiry.support-download-inquiry': {
    path: '/form-export/support-download-inquiries',
    filename: 'support-download-inquiries.csv',
  },
  'api::request-quote-inquiry.request-quote-inquiry': {
    path: '/form-export/request-quote-inquiries',
    filename: 'request-a-quote.csv',
  },
};

export default function FormExportListAction() {
  const { slug } = useParams<{ slug?: string }>();
  const config = slug ? EXPORT_BY_MODEL[slug] : null;
  const [loading, setLoading] = useState(false);

  if (!config) {
    return null;
  }

  const handleClick = async () => {
    setLoading(true);
    try {
      await downloadFormExportCsv(config.path, config.filename);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      startIcon={<Download />}
      variant="secondary"
      onClick={handleClick}
      loading={loading}
    >
      Export CSV
    </Button>
  );
}

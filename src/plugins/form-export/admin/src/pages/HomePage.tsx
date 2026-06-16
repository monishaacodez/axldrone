import { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  Typography,
  Main,
} from '@strapi/design-system';
import { Download } from '@strapi/icons';
import { downloadFormExportCsv } from '../../../../../admin/utils/downloadFormExportCsv';
import { PLUGIN_ID } from '../pluginId';

type ExportItem = {
  id: string;
  title: string;
  description: string;
  path: string;
  filename: string;
};

const EXPORTS: ExportItem[] = [
  {
    id: 'contact',
    title: 'Contact inquiries',
    description: 'Submissions from the /contact/ form',
    path: `/${PLUGIN_ID}/contact-inquiries`,
    filename: 'contact-inquiries.csv',
  },
  {
    id: 'career',
    title: 'Career applications',
    description: 'Job applications from career detail pages',
    path: `/${PLUGIN_ID}/career-applications`,
    filename: 'career-applications.csv',
  },
  {
    id: 'support',
    title: 'Support download inquiries',
    description: 'Support product brochure download popups',
    path: `/${PLUGIN_ID}/support-download-inquiries`,
    filename: 'support-download-inquiries.csv',
  },
  {
    id: 'request-quote',
    title: 'Request a quote',
    description:
      'Request a Quote popup submissions — browse in Content Manager → Request Quote Inquiry',
    path: `/${PLUGIN_ID}/request-quote-inquiries`,
    filename: 'request-a-quote.csv',
  },
  {
    id: 'all',
    title: 'All form submissions',
    description: 'Combined export with a Form Type column',
    path: `/${PLUGIN_ID}/all`,
    filename: 'all-form-submissions.csv',
  },
];

export default function HomePage() {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async (item: ExportItem) => {
    setLoadingId(item.id);
    setError(null);
    try {
      await downloadFormExportCsv(item.path, item.filename);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Download failed. Try again.',
      );
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <Main>
      <Box padding={8}>
        <Typography variant="alpha" as="h1">
          Form exports
        </Typography>
        <Box paddingTop={2} paddingBottom={6}>
          <Typography variant="omega" textColor="neutral600">
            Download form submission data as CSV (Excel-compatible, UTF-8 with
            BOM). Exports include all records, newest first.
          </Typography>
        </Box>

        {error ? (
          <Box paddingBottom={4}>
            <Typography textColor="danger600">{error}</Typography>
          </Box>
        ) : null}

        <Flex direction="column" gap={4} alignItems="stretch">
          {EXPORTS.map((item) => (
            <Box
              key={item.id}
              padding={4}
              background="neutral0"
              hasRadius
              shadow="tableShadow"
            >
              <Flex justifyContent="space-between" alignItems="center" gap={4}>
                <Box>
                  <Typography variant="delta" fontWeight="bold">
                    {item.title}
                  </Typography>
                  <Typography variant="pi" textColor="neutral600">
                    {item.description}
                  </Typography>
                </Box>
                <Button
                  startIcon={<Download />}
                  onClick={() => handleDownload(item)}
                  loading={loadingId === item.id}
                  disabled={loadingId !== null && loadingId !== item.id}
                >
                  Download CSV
                </Button>
              </Flex>
            </Box>
          ))}
        </Flex>

        <Box paddingTop={6}>
          <Typography variant="pi" textColor="neutral600">
            Tip: use the Download CSV buttons above. Direct file links are not
            supported because exports require your admin session.
          </Typography>
        </Box>
      </Box>
    </Main>
  );
}

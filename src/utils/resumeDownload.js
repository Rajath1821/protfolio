import { PERSONAL_INFO } from '../data/portfolioData';

/**
 * Verifies that /resume.pdf is a real PDF file before initiating download,
 * avoiding corrupted HTML fallback downloads if the PDF has not been placed in public/resume.pdf yet.
 */
export async function handleResumeDownload(onUnavailable) {
  try {
    const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || !contentType.toLowerCase().includes('pdf')) {
      if (onUnavailable) {
        onUnavailable(
          'Resume PDF file is not yet placed at public/resume.pdf. Please copy your actual resume PDF to public/resume.pdf.'
        );
      }
      return false;
    }

    const link = document.createElement('a');
    link.href = PERSONAL_INFO.resumePath;
    link.download = PERSONAL_INFO.resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    if (onUnavailable) {
      onUnavailable('Unable to verify resume PDF availability right now.');
    }
    return false;
  }
}

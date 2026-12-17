import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { PortableTextContent } from '@/components/portable-text/portable-text-content';
import type { PortableTextContent as PortableTextValue } from '@/types/cms';

const span = (key: string, text: string, marks: string[] = []) => ({
  _type: 'span',
  _key: key,
  text,
  marks,
});

const block = (key: string, style: string, children: ReturnType<typeof span>[], extra = {}) => ({
  _type: 'block',
  _key: key,
  style,
  markDefs: [],
  children,
  ...extra,
});

const VALUE = [
  block('b1', 'h2', [span('s1', 'Content and code')]),
  block('b2', 'normal', [span('s2', 'A paragraph.')]),
  block('b3', 'normal', [span('s3', 'First point')], { listItem: 'bullet', level: 1 }),
  block('b4', 'normal', [span('s4', 'Read the docs', ['l1'])], {
    markDefs: [{ _key: 'l1', _type: 'link', href: 'https://example.com' }],
  }),
  block('b5', 'normal', [span('s5', 'Bad link', ['l2'])], {
    markDefs: [{ _key: 'l2', _type: 'link', href: 'javascript:alert(1)' }],
  }),
  {
    _type: 'image',
    _key: 'i1',
    alt: 'Team whiteboard',
    asset: { _type: 'reference', _ref: 'image-abc-1200x800-jpg' },
  },
] as unknown as PortableTextValue;

describe('PortableTextContent', () => {
  it('renders headings, paragraphs and lists from the CMS', () => {
    render(<PortableTextContent value={VALUE} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Content and code' })).toBeInTheDocument();
    expect(screen.getByText('A paragraph.')).toBeInTheDocument();
    expect(screen.getByRole('listitem')).toHaveTextContent('First point');
  });

  it('opens external links safely in a new tab', () => {
    render(<PortableTextContent value={VALUE} />);

    const link = screen.getByRole('link', { name: 'Read the docs' });

    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders unsafe links as plain text', () => {
    render(<PortableTextContent value={VALUE} />);

    expect(screen.getByText('Bad link')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Bad link' })).not.toBeInTheDocument();
  });

  it('renders inline images with alt text and a caption', () => {
    render(<PortableTextContent value={VALUE} />);

    expect(screen.getByRole('img', { name: 'Team whiteboard' })).toBeInTheDocument();
    expect(screen.getByText('Team whiteboard', { selector: 'figcaption' })).toBeInTheDocument();
  });
});

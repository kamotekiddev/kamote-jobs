import parse, { Element, HTMLReactParserOptions } from 'html-react-parser';
import { cn } from '@/lib/utils';

type Props = {
    content?: string;
    className?: string;
};

// The editor saves inline styles (justified text, fixed fonts). Drop them so
// every description reads in the app's own type.
const options: HTMLReactParserOptions = {
    replace: (node) => {
        if (node instanceof Element && node.attribs?.style)
            delete node.attribs.style;
    },
};

const AboutJob = ({ content = '', className }: Props) => (
    <article
        className={cn(
            'rounded-card border border-line bg-white p-5 sm:px-8 sm:py-7',
            className
        )}
    >
        <div className='prose max-w-[68ch] text-[15px] leading-[1.65] text-ink-2 prose-headings:mb-2 prose-headings:mt-6 prose-headings:text-[17px] prose-headings:font-semibold prose-headings:text-ink first:prose-headings:mt-0 prose-p:my-0 prose-p:mb-5 prose-a:text-brand prose-strong:text-ink prose-ul:my-0 prose-ul:mb-5 prose-ul:pl-5 prose-ol:my-0 prose-ol:mb-5 prose-li:my-1 prose-li:marker:text-ink-faint sm:prose-headings:text-lg [&>*:first-child]:mt-0 [&>*:last-child]:mb-0'>
            {parse(content, options)}
        </div>
    </article>
);

export default AboutJob;
